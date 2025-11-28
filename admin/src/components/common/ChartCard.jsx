import React from 'react'
import { Card, CardContent, CardHeader, IconButton, Menu, MenuItem } from '@mui/material'
import { MoreVert as MoreVertIcon } from '@mui/icons-material'
import ReactECharts from 'echarts-for-react'

function ChartCard({ title, options, height = 300, chartOptions }) {
  const [anchorEl, setAnchorEl] = React.useState(null)

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleMenuClose = () => {
    setAnchorEl(null)
  }

  return (
    <Card>
      <CardHeader
        title={title}
        action={
          chartOptions && chartOptions.length > 0 ? (
            <>
              <IconButton onClick={handleMenuOpen} size="small">
                <MoreVertIcon />
              </IconButton>
              <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
              >
                {chartOptions.map((option, index) => (
                  <MenuItem
                    key={index}
                    onClick={() => {
                      option.action()
                      handleMenuClose()
                    }}
                  >
                    {option.label}
                  </MenuItem>
                ))}
              </Menu>
            </>
          ) : null
        }
      />
      <CardContent>
        <ReactECharts
          option={options}
          style={{ height: `${height}px` }}
          opts={{ renderer: 'svg' }}
        />
      </CardContent>
    </Card>
  )
}

export default ChartCard

