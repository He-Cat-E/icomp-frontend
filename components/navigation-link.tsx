"use client"

import Link from "next/link"
import { useNavigation } from "@/lib/navigation-context"
import type { LinkProps } from "next/link"
import { forwardRef } from "react"

type NavigationLinkProps = LinkProps & {
  children: React.ReactNode
  className?: string
}

export const NavigationLink = forwardRef<HTMLAnchorElement, NavigationLinkProps>(
  ({ children, href, className, ...props }, ref) => {
    const { startNavigation } = useNavigation()

    const handleClick = () => {
      // Only start navigation if href is different from current path
      if (typeof href === "string") {
        startNavigation()
      }
    }

    return (
      <Link
        ref={ref}
        href={href}
        className={className}
        onClick={handleClick}
        {...props}
      >
        {children}
      </Link>
    )
  }
)

NavigationLink.displayName = "NavigationLink"

