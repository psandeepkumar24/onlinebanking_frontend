import { render, screen } from "@testing-library/react";
import App from "./App";
import { MemoryRouter } from "react-router-dom";

// Mock axios so Jest doesn't fail
jest.mock("axios", () => ({
  get: jest.fn(),
  post: jest.fn(),
}));

// Mock react-toastify
jest.mock("react-toastify", () => ({
  toast: { success: jest.fn(), error: jest.fn() },
  ToastContainer: () => <div />,
}));

beforeEach(() => {
  // Mock sessionStorage
  const mockCustomer = { isAccountLinked: "Yes" };
  sessionStorage.setItem("active-customer", JSON.stringify(mockCustomer));
});

afterEach(() => sessionStorage.clear());

test("renders welcome message", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  const heading = screen.getByText(/welcome to online banking system/i);
  expect(heading).toBeInTheDocument();
});

test("renders CustomerHeader menu items", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>
  );

  expect(screen.getByText(/Money Transfer/i)).toBeInTheDocument();
  expect(screen.getByText(/Bank Account/i)).toBeInTheDocument();
  expect(screen.getByText(/Transaction History/i)).toBeInTheDocument();
  expect(screen.getByText(/Logout/i)).toBeInTheDocument();
});
