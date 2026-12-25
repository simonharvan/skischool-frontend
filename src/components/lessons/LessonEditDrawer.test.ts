import { mount, flushPromises } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { updateLesson } from '@/api/lessons'
import { i18n } from '@/i18n'
import type { Lesson } from '@/types'
import LessonEditDrawer from './LessonEditDrawer.vue'

vi.mock('@/api/lessons', () => ({ createLesson: vi.fn(), deleteLesson: vi.fn(), updateLesson: vi.fn() }))

const lesson = (over: Partial<Lesson> = {}) =>
  ({
    id: 7,
    from: '2026-12-25 09:00:00',
    to: '2026-12-25 10:00:00',
    name: 'Jana',
    type: 'ski',
    price: 35,
    status: 'paid',
    persons_count: 1,
    note: null,
    instructor: { id: 3, name: 'Ivan' },
    client: { id: 5, name: 'Jana' },
    is_time_off: false,
    ...over,
  }) as Lesson

async function openDrawer(l: Lesson) {
  const wrapper = mount(LessonEditDrawer, {
    // the real select re-renders endlessly in jsdom, which has no layout
    global: { plugins: [i18n], stubs: { teleport: true, transition: true, ElSelect: true } },
  })
  ;(wrapper.vm as unknown as { open: (l: Lesson) => void }).open(l)
  await nextTick()
  await flushPromises()
  return wrapper
}

describe('LessonEditDrawer', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    vi.mocked(updateLesson).mockReset().mockResolvedValue({} as never)
  })

  it('saves changes to a paid lesson without touching its status', async () => {
    const wrapper = await openDrawer(lesson())
    expect(wrapper.find('[data-test="paid-hint"]').exists()).toBe(true)

    await wrapper.find('textarea').setValue('Prilba')
    await wrapper.find('.el-button--primary').trigger('click')
    await flushPromises()

    expect(updateLesson).toHaveBeenCalledTimes(1)
    const [id, payload] = vi.mocked(updateLesson).mock.calls[0]
    expect(id).toBe(7)
    expect(payload).toMatchObject({ price: 35, note: 'Prilba' })
    expect(payload).not.toHaveProperty('status')
  })

  it('keeps delete, pay and time off unavailable for a paid lesson', async () => {
    const wrapper = await openDrawer(lesson())
    expect(wrapper.find('.el-button--danger').attributes('disabled')).toBeDefined()
    expect(wrapper.find('.el-button--success').exists()).toBe(false)
    expect(wrapper.find('.el-switch').classes()).toContain('is-disabled')
  })

  it('shows no paid hint for an unpaid lesson', async () => {
    const wrapper = await openDrawer(lesson({ status: 'unpaid' }))
    expect(wrapper.find('[data-test="paid-hint"]').exists()).toBe(false)
    expect(wrapper.find('.el-switch').classes()).not.toContain('is-disabled')
  })
})
