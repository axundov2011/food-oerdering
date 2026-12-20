import React, { type ReactNode } from 'react'

type Props = { children: ReactNode; className?: string };

const Title = ({children, className = ""}: Props) => {
  return (
    <div className={`${className} font-bold mb-4`}>{children}</div>
  )
}
//font-dancing font-bold
export default Title