"use client"

import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { useCart } from "@/lib/cart-context"
import { useLanguage } from "@/lib/i18n/language-context"
import { useToast } from "@/hooks/use-toast"
import Image from "next/image"
import { Plus, Minus, Trash2 } from "lucide-react"
import Link from "next/link"

type CartPanelProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CartPanel({ open, onOpenChange }: CartPanelProps) {
  const { t } = useLanguage()
  const { cartItems, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart()
  const { toast } = useToast()

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    const item = cartItems.find((item) => item.product.id === productId)
    if (newQuantity <= 0) {
      if (item) {
        removeFromCart(productId)
        toast({
          title: t.productRemovedFromCart,
          description: item.product.name,
        })
      }
    } else {
      updateQuantity(productId, newQuantity)
      if (item) {
        toast({
          title: t.quantityUpdated,
          description: `${item.product.name} - ${newQuantity}x`,
        })
      }
    }
  }

  const handleRemoveFromCart = (productId: number) => {
    const item = cartItems.find((item) => item.product.id === productId)
    if (item) {
      removeFromCart(productId)
      toast({
        title: t.productRemovedFromCart,
        description: item.product.name,
      })
    }
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:w-[400px] md:w-[500px] bg-blue-light p-0 flex flex-col">
        <SheetHeader className="px-4 sm:px-6 pt-6">
          <SheetTitle className="text-display-small font-bold text-navy">
            {t.cart}
          </SheetTitle>
        </SheetHeader>

        <div className="flex flex-col flex-1 overflow-hidden px-4 sm:px-6 pb-4 sm:pb-6">
          {cartItems.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <p className="text-body-large text-navy-dark mb-2">
                  {t.cartEmpty}
                </p>
                <p className="text-body-medium text-blue-text">
                  {t.cartEmptyDescription}
                </p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto space-y-2">
                {cartItems.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-4 px-4 py-2 bg-blue-mid rounded-lg border border-blue-border/30"
                  >
                    <Link
                      href={`/products/${item.product.id}`}
                      onClick={() => onOpenChange(false)}
                      className="relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-blue-light rounded-lg overflow-hidden border border-blue-border/30"
                    >
                      <Image
                        src={item.product.image || "/placeholder.svg"}
                        alt={item.product.name}
                        fill
                        className="object-contain p-2"
                        sizes="96px"
                      />
                    </Link>

                    <div className="flex-1 min-w-0">
                      <Link
                        href={`/products/${item.product.id}`}
                        onClick={() => onOpenChange(false)}
                        className="block"
                      >
                        <h3 className="text-title-medium font-semibold text-navy mb-1 line-clamp-2 hover:text-navy-dark transition-colors">
                          {item.product.name}
                        </h3>
                      </Link>
                      <p className="text-body-medium text-navy font-bold mb-3">
                        {item.product.price}
                      </p>

                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleQuantityChange(item.product.id, item.quantity - 1)}
                            className="p-1.5 rounded-4xl bg-blue-light cursor-pointer hover:bg-blue-border/50 transition-colors"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="h-4 w-4 text-navy" />
                          </button>
                          <span className="text-body-medium font-semibold text-navy min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.product.id, item.quantity + 1)}
                            className="p-1.5 rounded-4xl bg-blue-light cursor-pointer hover:bg-blue-border/50 transition-colors"
                            aria-label="Increase quantity"
                          >
                            <Plus className="h-4 w-4 text-navy" />
                          </button>
                        </div>

                        <button
                          onClick={() => handleRemoveFromCart(item.product.id)}
                          className="p-1.5 rounded-4xl bg-blue-light cursor-pointer hover:bg-blue-mid hover:text-blue-light transition-colors"
                          aria-label="Remove from cart"
                        >
                          <Trash2 className="h-4 w-4 text-navy" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="border-t border-blue-border/30 pt-4 mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-title-medium font-semibold text-navy">
                    {t.total}
                  </span>
                  <span className="text-display-small font-bold text-navy">
                    {getTotalPrice()}
                  </span>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => {
                      clearCart()
                      toast({
                        title: t.clearCart,
                        description: t.cartEmpty,
                      })
                    }}
                    className="flex-1 border-2 cursor-pointer border-navy text-navy hover:bg-navy hover:text-blue-light"
                  >
                    {t.clearCart}
                  </Button>
                  <Button
                    className="flex-1 cursor-pointer bg-navy hover:bg-navy-dark text-blue-light"
                    onClick={() => {
                      // TODO: Navigate to checkout
                      console.log("Checkout")
                    }}
                  >
                    {t.checkout}
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  )
}

