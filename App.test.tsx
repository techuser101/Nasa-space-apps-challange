import { render, screen } from '@testing-library/react'
import App from './App'

test('renders NASA Image Explorer title', () => {
  render(<App />)
  const titleElement = screen.getByText(/Embiggen Your Eyes!/i)
  expect(titleElement).toBeInTheDocument()
})

test('renders search section', () => {
  render(<App />)
  const searchElement = screen.getByText(/Search NASA Images/i)
  expect(searchElement).toBeInTheDocument()
})

test('renders image viewer placeholder', () => {
  render(<App />)
  const viewerElement = screen.getByText(/Image Viewer/i)
  expect(viewerElement).toBeInTheDocument()
})

