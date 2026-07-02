import { render, screen, fireEvent, within } from "@testing-library/react";
import { CartPage } from "./CartPage";
import type { CartItem } from "./types";

const items: CartItem[] = [
  {
    id: "line-1",
    productId: "p-1",
    name: "Áo thun cotton",
    imageUrl: "/img/tshirt.jpg",
    unitPriceVnd: 150000,
    quantity: 2,
  },
  {
    id: "line-2",
    productId: "p-2",
    name: "Quần jeans",
    imageUrl: "/img/jeans.jpg",
    unitPriceVnd: 400000,
    quantity: 1,
  },
];

describe("CartPage", () => {
  it("renders all cart line items", () => {
    render(<CartPage items={items} />);
    expect(screen.getAllByTestId("cart-line-item")).toHaveLength(2);
    expect(screen.getByText("Áo thun cotton")).toBeInTheDocument();
    expect(screen.getByText("Quần jeans")).toBeInTheDocument();
  });

  it("computes subtotal from integer minor units", () => {
    // 150000 * 2 + 400000 * 1 = 700000
    render(<CartPage items={items} />);
    expect(screen.getByTestId("cart-subtotal")).toHaveTextContent("700.000");
  });

  it("shows empty state when no items", () => {
    render(<CartPage items={[]} />);
    expect(screen.getByTestId("cart-empty")).toBeInTheDocument();
  });

  it("calls onUpdateQuantity when increasing quantity", () => {
    const onUpdateQuantity = jest.fn();
    render(<CartPage items={items} onUpdateQuantity={onUpdateQuantity} />);
    const firstItem = screen.getAllByTestId("cart-line-item")[0];
    fireEvent.click(
      within(firstItem).getByRole("button", { name: "Tăng số lượng" }),
    );
    expect(onUpdateQuantity).toHaveBeenCalledWith("line-1", 3);
  });

  it("disables decrease button at quantity 1", () => {
    const onUpdateQuantity = jest.fn();
    render(<CartPage items={items} onUpdateQuantity={onUpdateQuantity} />);
    const secondItem = screen.getAllByTestId("cart-line-item")[1];
    const decreaseBtn = within(secondItem).getByRole("button", {
      name: "Giảm số lượng",
    });
    expect(decreaseBtn).toBeDisabled();
  });

  it("calls onRemoveItem when clicking remove", () => {
    const onRemoveItem = jest.fn();
    render(<CartPage items={items} onRemoveItem={onRemoveItem} />);
    const firstItem = screen.getAllByTestId("cart-line-item")[0];
    fireEvent.click(
      within(firstItem).getByRole("button", {
        name: /Xóa Áo thun cotton/,
      }),
    );
    expect(onRemoveItem).toHaveBeenCalledWith("line-1");
  });
});
