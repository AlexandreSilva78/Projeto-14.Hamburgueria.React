
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import Box from '@mui/material/Box';
import Collapse from '@mui/material/Collapse';
import IconButton from '@mui/material/IconButton';

import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';

import Typography from '@mui/material/Typography';
import PropTypes from 'prop-types';
import { useState } from 'react';
import { api } from '../../../services/api';
import { formatDate } from '../../../utils/formatDate';
import { orderStatusOptions } from './orderStatus';
import { ProductImage, SelectStatus, OfferSquare  } from './styles';

export function Row({ row, setOrders, orders }) {
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  async function newStatusOrder(id, status) {
    try {
      setLoading(true)

      await api.put(`/orders/${id}`, { status });

      const newOrders = orders.map(order =>
        order._id === id ? { ...order, status } : order,
      );
      setOrders(newOrders);
    } catch (err) {
      console.error(err);
    }
    finally {
      setLoading(false);
    }
  }

  return (
    <>
      <TableRow sx={{ '& > *': { borderBottom: 'unset' } }}>
        <TableCell>
          <IconButton
            aria-label="expand row"
            size="small"
            onClick={() => setOpen(!open)}
          >
            {open ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
          </IconButton>
        </TableCell>
        <TableCell component="th" scope="row">
          {row._id}
        </TableCell>
        <TableCell>{row.user?.name}</TableCell>
        <TableCell>{formatDate(row.createdAt)}</TableCell>
        <TableCell>
          <SelectStatus
            options={orderStatusOptions.filter((status) => status.id !== 0)}
            placeholder="Status"
            defaultValue={orderStatusOptions.find((status) => status.value === row.status || null,
            )}
            onChange={(status) => newStatusOrder(row._id, status.value)}
            isLoading={loading}
            menuPortalTarget={document.body}
          />
        </TableCell>
        <TableCell>
          {row.products.reduce((acc, p) => acc + p.quantity, 0)}
        </TableCell>
      </TableRow>
      <TableRow>
        <TableCell style={{ paddingBottom: 0, paddingTop: 0 }} colSpan={6}>
          <Collapse in={open} timeout="auto" unmountOnExit>
            <Box sx={{ margin: 1 }}>
              <Typography variant="h6" gutterBottom component="div">
                Pedido
              </Typography>
              <Table size="small" aria-label="purchases">
                <TableHead>
                  <TableRow>
                    <TableCell>Quantidade</TableCell>
                    <TableCell>Produto</TableCell>
                    <TableCell>Categoria</TableCell>
                    <TableCell>Produtos</TableCell>
                    <TableCell>Produtos Offer</TableCell>
                    <TableCell>Valor Un</TableCell>
                    <TableCell>Sub Total</TableCell>
                  </TableRow>
                </TableHead>

                <TableBody>
                  {row.products.map((product) => (
                    <TableRow key={product.id}>
                      <TableCell component="th" scope="row">{product.quantity}</TableCell>
                      <TableCell>{product.name}</TableCell>
                      <TableCell>{product.category}</TableCell>

                      <TableCell>
                        <ProductImage src={product.url} alt={product.name} />
                      </TableCell>

                      <TableCell>
                        <OfferSquare isOffer={product.offer} />
                      </TableCell>

                      <TableCell>
                        R$ {(Number(product.price) / 100).toFixed(2).replace('.', ',')}
                      </TableCell>

                      <TableCell>
                        R$ {((Number(product.price) / 100) * product.quantity)
                          .toFixed(2)
                          .replace('.', ',')}
                      </TableCell>

                    </TableRow>
                  ))}
                </TableBody>

                <TableRow>
                  <TableCell colSpan={6} style={{ fontWeight: "bold", textAlign: "right" }}>
                    Total do Pedido:
                  </TableCell>
                  <TableCell style={{ fontWeight: "bold" }}>
                    R$ {row.products
                      .reduce((acc, p) => acc + (Number(p.price) / 100) * p.quantity, 0)
                      .toFixed(2)
                      .replace('.', ',')}
                  </TableCell>
                </TableRow>
              </Table>
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
}

Row.propTypes = {
  orders: PropTypes.array.isRequired,
  setOrders: PropTypes.func.isRequired,
  row: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    createdAt: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
    user: PropTypes.shape({
      name: PropTypes.string.isRequired,
    }).isRequired,
    products: PropTypes.arrayOf(
      PropTypes.shape({
        id: PropTypes.number.isRequired,
        category: PropTypes.string.isRequired,
        name: PropTypes.string.isRequired,
        price: PropTypes.oneOfType([PropTypes.number, PropTypes.string])
          .isRequired,
        quantity: PropTypes.number.isRequired,
        url: PropTypes.string.isRequired,
      }),
    ).isRequired,
  }).isRequired,
};