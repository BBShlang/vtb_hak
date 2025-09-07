import { mount } from '@testing-library/vue'
import HomeView from '@/views/public/HomeView.vue'

test('shows hero text', () => {
  const { getByText } = mount(HomeView)
  getByText('Платформа автоматизированных собеседований')
})
