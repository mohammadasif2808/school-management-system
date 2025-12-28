import React from 'react'

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
}

const classes = {
  primary: 'bg-indigo-600 text-white hover:bg-indigo-700',
  secondary: 'bg-slate-100 text-slate-800 hover:bg-slate-200',
  ghost: 'bg-transparent text-slate-700 hover:bg-slate-50'
}

const Button: React.FC<Props> = ({ variant = 'primary', className = '', children, ...rest }) => {
  return (
    <button {...rest} className={`px-3 py-1 rounded ${classes[variant]} ${className}`}> 
      {children}
    </button>
  )
}

export default Button
