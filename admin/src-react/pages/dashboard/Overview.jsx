import React, { useEffect } from 'react'
import { Grid, Card, CardContent, Typography, Box, Avatar } from '@mui/material'
import { motion } from 'framer-motion'
import {
  People as PeopleIcon,
  Inventory2 as BoxIcon,
  Schedule as ScheduleIcon,
  AccountBalanceWallet as WalletIcon,
} from '@mui/icons-material'
import { useSelector, useDispatch } from 'react-redux'
import { selectUser } from '../../app/features/auth/authSlice'
import { setStats } from '../../app/features/analytics/analyticsSlice'
import { formatters } from '../../utils/formatters'
import ReactECharts from 'echarts-for-react'

const KPI_CARD_ANIMATION = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.5 },
}

function Overview() {
  const dispatch = useDispatch()
  const user = useSelector(selectUser)
  const { stats } = useSelector((state) => state.analytics)

  useEffect(() => {
    // Fetch dashboard stats
    // This would typically call an API
    dispatch(setStats({
      totalUsers: 150,
      activeBoxes: 45,
      pendingRequests: 12,
      walletBalance: 12500,
    }))
  }, [dispatch])

  const ordersChartOption = {
    tooltip: {
      trigger: 'axis',
    },
    legend: {
      data: ['Orders', 'Requests'],
    },
    xAxis: {
      type: 'category',
      data: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    },
    yAxis: {
      type: 'value',
    },
    series: [
      {
        name: 'Orders',
        type: 'line',
        data: [120, 132, 101, 134, 90, 230, 210],
        smooth: true,
      },
      {
        name: 'Requests',
        type: 'line',
        data: [220, 182, 191, 234, 290, 330, 310],
        smooth: true,
      },
    ],
  }

  return (
    <Box>
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" fontWeight="bold" gutterBottom>
          Dashboard Overview
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Welcome back, {user?.firstName}!
        </Typography>
      </Box>

      {/* KPI Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <motion.div {...KPI_CARD_ANIMATION}>
            <Card
              sx={{
                background: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
                color: 'white',
              }}
            >
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.75, mb: 1, display: 'block' }}>
                      Total Users
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {stats.totalUsers}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                    <PeopleIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div {...KPI_CARD_ANIMATION} transition={{ delay: 0.1 }}>
            <Card sx={{ bgcolor: 'info.main', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.75, mb: 1, display: 'block' }}>
                      Active Boxes
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {stats.activeBoxes}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                    <BoxIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div {...KPI_CARD_ANIMATION} transition={{ delay: 0.2 }}>
            <Card sx={{ bgcolor: 'warning.main', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.75, mb: 1, display: 'block' }}>
                      Pending Requests
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {stats.pendingRequests}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                    <ScheduleIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <motion.div {...KPI_CARD_ANIMATION} transition={{ delay: 0.3 }}>
            <Card sx={{ bgcolor: 'success.main', color: 'white' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="caption" sx={{ opacity: 0.75, mb: 1, display: 'block' }}>
                      Wallet Balance
                    </Typography>
                    <Typography variant="h4" fontWeight="bold">
                      {formatters.currency(stats.walletBalance)}
                    </Typography>
                  </Box>
                  <Avatar sx={{ bgcolor: 'rgba(255,255,255,0.2)', width: 48, height: 48 }}>
                    <WalletIcon />
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </motion.div>
        </Grid>
      </Grid>

      {/* Charts */}
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Orders vs Requests (Last 30 Days)
              </Typography>
              <ReactECharts option={ordersChartOption} style={{ height: '300px' }} />
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                User Growth
              </Typography>
              <ReactECharts
                option={{
                  xAxis: {
                    type: 'category',
                    data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                  },
                  yAxis: { type: 'value' },
                  series: [
                    {
                      name: 'Users',
                      type: 'bar',
                      data: [120, 200, 150, 80, 70, 110],
                    },
                  ],
                }}
                style={{ height: '300px' }}
              />
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  )
}

export default Overview

