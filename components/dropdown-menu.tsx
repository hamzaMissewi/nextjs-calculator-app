'use client'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'
import { AnimatePresence, motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { IconType } from 'react-icons/lib'
import { MdOutlineArrowDropDown } from 'react-icons/md'

export type MenuItem = {
  title: string
  href: string
  icon?: IconType | LucideIcon
  notVisible?: boolean
  description?: string // Add optional description property
}


export function DropdownMenuComponent({
  menuData,
  MenuIcon,
  menuTitle,
  // toggleClassname
}: {
  menuData: MenuItem[]
  MenuIcon?: IconType
  menuTitle?: string
  // toggleClassname?: string
}) {
  const path = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const selectedItem = menuData.find(item => item?.href === path) || null

  const handleItemClick = (item: MenuItem) => {
    setIsOpen(false)
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          size="sm"
          variant={"default"}
          className={cn(
            'group relative overflow-hidden rounded-lg border px-2 py-0 font-medium',
            'bg-background/50 backdrop-blur-sm transition-all duration-300',
            'border-cyan-500/30 text-foreground shadow-md shadow-cyan-500/10',
            'hover:border-cyan-400 hover:bg-cyan-500/10 hover:shadow-cyan-400/30',
            'dark:border-emerald-500/30 dark:shadow-emerald-500/10',
            'dark:hover:border-emerald-400 dark:hover:bg-emerald-500/10 dark:hover:shadow-emerald-400/30',
            path === selectedItem?.href &&
            'border-cyan-500 bg-cyan-500/20 font-semibold text-cyan-700 shadow-cyan-500/40 dark:border-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400 dark:shadow-emerald-500/40',
          )}
        >
          {MenuIcon && (
            <motion.div
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.2 }}
            >
              <MenuIcon className='relative h-2 w-2' />
            </motion.div>
          )}

          {menuTitle || selectedItem?.title &&
            <span className='z-10 text-xl font-medium'>
              {/* {menuTitle || menuData[0]?.title || 'Menu'} */}
              {menuTitle || selectedItem?.title}
            </span>
          }

          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            <MdOutlineArrowDropDown className='relative h-8 w-8' size={24} />
          </motion.div>
        </Button>
      </DropdownMenuTrigger>

      <AnimatePresence>
        {isOpen && (
          <DropdownMenuContent
            className='bg-background/95 dark:bg-background/95 mt-2 min-w-[200px] overflow-hidden rounded-lg border p-1 shadow-2xl backdrop-blur-xl'
            align='center'
          >
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.2 }}
              className='space-y-1'
            >
              {menuData.map((item, index) => {
                // Check if item is a submenu (has children)
                if (Array.isArray(item)) {
                  return (
                    <div key={index} className="relative">
                      <DropdownMenuItem
                        asChild
                        className={cn(
                          'group relative overflow-hidden rounded-md px-3 py-2 text-sm cursor-pointer transition-all duration-200',
                          'border border-transparent bg-transparent',
                          'hover:border-cyan-500/50 hover:bg-cyan-500/10',
                          'dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10',
                          item.href === path &&
                          'border-cyan-500/50 bg-cyan-500/20 font-semibold text-cyan-700 dark:border-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400'
                        )}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-sm font-medium text-foreground">
                            {item.title}
                          </span>
                          <MdOutlineArrowDropDown className="h-3 w-3" />
                        </div>
                      </DropdownMenuItem>

                      {/* Submenu items */}
                      <div className="ml-4 pl-2 border-l border-cyan-500/30">
                        {item.map((subItem, subIndex) => (
                          <DropdownMenuItem
                            key={subIndex}
                            onClick={() => {
                              handleItemClick(subItem)
                              // Handle navigation manually for submenu items
                              if (subItem.href) {
                                if (subItem.href.includes('http')) {
                                  window.open(subItem.href, '_blank')
                                } else {
                                  window.location.href = subItem.href
                                }
                              }
                            }}
                            className={cn(
                              'group relative overflow-hidden rounded-md px-3 py-2 text-sm cursor-pointer transition-all duration-200',
                              'border border-transparent bg-transparent',
                              'hover:border-cyan-500/50 hover:bg-cyan-500/10',
                              'dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10',
                              subItem.href === path &&
                              'border-cyan-500/50 bg-cyan-500/20 font-semibold text-cyan-700 dark:border-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400'
                            )}
                          >
                            <div className="flex items-center justify-between w-full gap-2">
                              {subItem.icon && (
                                <motion.div
                                  whileHover={{ scale: 1.1, rotate: 5 }}
                                  transition={{ duration: 0.2 }}
                                >
                                  <subItem.icon className="h-4 w-4 text-cyan-600 dark:text-emerald-400" />
                                </motion.div>
                              )}
                              <span className="text-sm font-medium text-foreground group-hover:text-cyan-700 dark:group-hover:text-emerald-400">
                                {subItem.title}
                              </span>
                            </div>

                            {subItem.href === path && (
                              <motion.div
                                layoutId='activeIndicator'
                                className="absolute right-2 h-2 w-2 rounded-full bg-cyan-500 dark:bg-emerald-400"
                                initial={false}
                                animate={{
                                  scale: [1, 1.2, 1],
                                  opacity: [0.5, 1, 0.5]
                                }}
                                transition={{
                                  duration: 2,
                                  repeat: Infinity,
                                  repeatType: 'loop'
                                }}
                              />
                            )}
                          </DropdownMenuItem>
                        ))}
                      </div>
                    </div>
                  )
                } else {
                  // Regular menu item
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <DropdownMenuItem
                        onClick={() => {
                          handleItemClick(item)
                          // Handle navigation for regular menu items
                          if (item.href) {
                            if (item.href.includes('http')) {
                              window.open(item.href, '_blank')
                            } else {
                              window.location.href = item.href
                            }
                          }
                        }}
                        className={cn(
                          'group relative overflow-hidden rounded-md px-3 py-2 text-sm cursor-pointer transition-all duration-200',
                          'border border-transparent bg-transparent',
                          'hover:border-cyan-500/50 hover:bg-cyan-500/10',
                          'dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10',
                          item.href === path &&
                          'border-cyan-500/50 bg-cyan-500/20 font-semibold text-cyan-700 dark:border-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400'
                        )}
                      >
                        <div className="flex items-center justify-between w-full">
                          <span className="text-sm font-medium text-foreground">
                            {item.title}
                          </span>
                          {item.href === path && (
                            <motion.div
                              layoutId='activeIndicator'
                              className="absolute right-2 h-2 w-2 rounded-full bg-cyan-500 dark:bg-emerald-400"
                              initial={false}
                              animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.5, 1, 0.5]
                              }}
                              transition={{
                                duration: 2,
                                repeat: Infinity,
                                repeatType: 'loop'
                              }}
                            />
                          )}
                        </div>
                      </DropdownMenuItem>
                    </motion.div>
                  )
                }
                // <DropdownMenuItem
                //   asChild
                //   onClick={() => handleItemClick(item)}
                //   className={cn(
                //     'group relative overflow-hidden rounded-md px-3 py-2 text-sm cursor-pointer transition-all duration-200',
                //     'border border-transparent bg-transparent',
                //     'hover:border-cyan-500/50 hover:bg-cyan-500/10',
                //     'dark:hover:border-emerald-500/50 dark:hover:bg-emerald-500/10',
                //     item.href === path &&
                //     'border-cyan-500/50 bg-cyan-500/20 font-semibold text-cyan-700 dark:border-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-400'
                //   )}
                // >
                //   <Link
                //     href={item.href}
                //     target={item.href.includes('http') ? '_blank' : undefined}
                //     rel={item.href.includes('http') ? 'noopener noreferrer' : undefined}
                //     className='flex items-center justify-between w-full gap-2'
                //   >
                //     <div className='flex items-center gap-2'>
                //       {item.icon && (
                //         <motion.div
                //           whileHover={{ scale: 1.1, rotate: 5 }}
                //           transition={{ duration: 0.2 }}
                //         >
                //           <item.icon className='h-4 w-4 text-cyan-600 dark:text-emerald-400' />
                //         </motion.div>
                //       )}
                //       <span className='text-sm font-medium text-foreground group-hover:text-cyan-700 dark:group-hover:text-emerald-400'>
                //         {item.title}
                //       </span>
                //     </div>

                //     {item.href === path && (
                //       <motion.div
                //         layoutId='activeIndicator'
                //         className='absolute right-2 h-2 w-2 rounded-full bg-cyan-500 dark:bg-emerald-400'
                //         initial={false}
                //         animate={{
                //           scale: [1, 1.2, 1],
                //           opacity: [0.5, 1, 0.5]
                //         }}
                //         transition={{
                //           duration: 2,
                //           repeat: Infinity,
                //           repeatType: 'loop'
                //         }}
                //       />
                //     )}
                //   </Link>
                // </DropdownMenuItem>
                //     </motion.div>
              })}
            </motion.div>
          </DropdownMenuContent>
        )}</AnimatePresence>
    </DropdownMenu >
  )
}
