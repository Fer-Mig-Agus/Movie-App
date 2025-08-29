import type { FC, ReactNode } from 'react'
import Header from '../components/Header'
import { Box } from '@mui/material'

interface Props{
  children : ReactNode
}

const MainLayout:FC<Props> = ({children}) => {
  return (
    <div>
        <Header/>
        <Box sx={{
          padding:'68px 1rem 1rem 1rem',
          backgroundColor:"#4a4a4a"
        }}>
          {children}
        </Box>
    </div>
  )
}

export default MainLayout
