import React, { useState, useMemo } from 'react'
import {
  Card,
  CardContent,
  CardHeader,
  TextField,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  InputAdornment,
  CircularProgress,
  Box,
  Typography,
} from '@mui/material'
import { Search as SearchIcon } from '@mui/icons-material'

function DataTable({
  title,
  headers,
  items,
  loading = false,
  total = 0,
  searchable = true,
  itemsPerPage = 20,
  onPageChange,
  onItemsPerPageChange,
  onSearch,
  renderRow,
  renderActions,
}) {
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(itemsPerPage)
  const [search, setSearch] = useState('')

  const handleSearch = (value) => {
    setSearch(value)
    if (onSearch) {
      onSearch(value)
    }
  }

  const handleChangePage = (event, newPage) => {
    setPage(newPage)
    if (onPageChange) {
      onPageChange(newPage + 1)
    }
  }

  const handleChangeRowsPerPage = (event) => {
    const newRowsPerPage = parseInt(event.target.value, 10)
    setRowsPerPage(newRowsPerPage)
    setPage(0)
    if (onItemsPerPageChange) {
      onItemsPerPageChange(newRowsPerPage)
    }
  }

  const getNestedValue = (obj, path) => {
    return path.split('.').reduce((o, p) => o?.[p], obj) ?? ''
  }

  return (
    <Card>
      <CardHeader
        title={title}
        action={renderActions && renderActions()}
      />
      <CardContent>
        {searchable && (
          <TextField
            fullWidth
            size="small"
            placeholder="Search..."
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
            sx={{ mb: 2 }}
          />
        )}

        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                {headers.map((header) => (
                  <TableCell key={header.key || header.label}>
                    {header.label}
                  </TableCell>
                ))}
                {renderActions && <TableCell>Actions</TableCell>}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={headers.length + (renderActions ? 1 : 0)} align="center">
                    <CircularProgress />
                  </TableCell>
                </TableRow>
              ) : items.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={headers.length + (renderActions ? 1 : 0)} align="center">
                    <Box sx={{ py: 4 }}>
                      <Typography variant="body2" color="text.secondary">
                        No data available
                      </Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                items.map((item, index) => (
                  <TableRow key={item.id || item._id || index}>
                    {headers.map((header) => (
                      <TableCell key={header.key || header.label}>
                        {renderRow
                          ? renderRow(item, header, getNestedValue(item, header.key))
                          : getNestedValue(item, header.key)}
                      </TableCell>
                    ))}
                    {renderActions && (
                      <TableCell>{renderActions(item, index)}</TableCell>
                    )}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        <TablePagination
          component="div"
          count={total}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[10, 20, 50, 100]}
        />
      </CardContent>
    </Card>
  )
}

export default DataTable

