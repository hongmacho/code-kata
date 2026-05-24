"use client"

import { cn } from "@/lib/utils"

interface TabsProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string
  onValueChange?: (value: string) => void
}

interface TabsContextType {
  value: string
  onValueChange: (value: string) => void
}

const TabsContext = ({ defaultValue = "", onValueChange, ...props }: TabsProps) => {
  const [value, setValue] = React.useState(defaultValue)

  return (
    <div {...props}>
      {React.Children.map(props.children, (child) =>
        React.cloneElement(child as React.ReactElement, {
          value,
          onValueChange: (newValue: string) => {
            setValue(newValue)
            onValueChange?.(newValue)
          },
        })
      )}
    </div>
  )
}

const Tabs = ({ className, ...props }: TabsProps) => (
  <div className={cn("w-full", className)} {...props} />
)

const TabsList = ({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("inline-flex h-10 items-center justify-center rounded-md bg-muted p-1 text-muted-foreground", className)} role="tablist" {...props} />
)

interface TabsTriggerProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  value?: string
}

const TabsTrigger = ({ className, value, ...props }: TabsTriggerProps) => (
  <button
    className={cn(
      "inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm",
      className
    )}
    role="tab"
    {...props}
  />
)

const TabsContent = ({ className, value, ...props }: React.HTMLAttributes<HTMLDivElement> & { value?: string }) => (
  <div className={cn("mt-2 ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2", className)} role="tabpanel" {...props} />
)

import React from "react"

export { Tabs, TabsList, TabsTrigger, TabsContent }
