import React from 'react'

type Props = React.InputHTMLAttributes<HTMLInputElement>

const Input: React.FC<Props> = (props) => {
  return <input className="w-full p-2 border rounded" {...props} />
}

export default Input
