import { mergeProps } from "@base-ui/react/merge-props"
import { useRender } from "@base-ui/react/use-render"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "group/badge inline-flex h-5 w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-4xl border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-all focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3!",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground [a]:hover:bg-primary/80",
        secondary:
          "bg-secondary text-secondary-foreground [a]:hover:bg-secondary/80",
        destructive:
          "bg-destructive/10 text-destructive focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:focus-visible:ring-destructive/40 [a]:hover:bg-destructive/20",
        outline:
          "border-border text-foreground [a]:hover:bg-muted [a]:hover:text-muted-foreground",
        ghost:
          "hover:bg-muted hover:text-muted-foreground dark:hover:bg-muted/50",
        link: "text-primary underline-offset-4 hover:underline",
        tag: "bg-muted text-muted-foreground",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

const itemTypeClasses = {
  agent: "bg-orange-500/15 text-orange-400 border-orange-500/25",
  skill: "bg-blue-500/15 text-blue-400 border-blue-500/25",
  plugin: "bg-purple-500/15 text-purple-400 border-purple-500/25",
  pack: "bg-green-500/15 text-green-400 border-green-500/25",
} as const

type ItemType = keyof typeof itemTypeClasses

function Badge({
  className,
  variant = "default",
  itemType,
  render,
  ...props
}: useRender.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & {
    itemType?: ItemType
  }) {
  const classes = itemType
    ? cn(badgeVariants({ variant: "outline" }), itemTypeClasses[itemType], className)
    : cn(badgeVariants({ variant }), className)

  return useRender({
    defaultTagName: "span",
    props: mergeProps<"span">(
      {
        className: classes,
      },
      props
    ),
    render,
    state: {
      slot: "badge",
      variant: itemType ? "outline" : variant,
    },
  })
}

export { Badge, badgeVariants, itemTypeClasses }
export type { ItemType }
