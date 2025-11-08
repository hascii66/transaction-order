import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TableContainer,
  Paper,
  Chip,
  useMediaQuery,
} from "@mui/material";

export default function OrdersTable({ data }: { data: any[] }) {
  const isMobile = useMediaQuery("(max-width:768px)");

  return (
    <TableContainer component={Paper} sx={{ overflowX: "auto" }}>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell>Account</TableCell>
            <TableCell>Operation</TableCell>
            <TableCell>Symbol</TableCell>
            <TableCell>Status</TableCell>
            <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
              Description
            </TableCell>
            <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
              Qty
            </TableCell>
            <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
              Price
            </TableCell>
            <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
              Date
            </TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell>{row.account}</TableCell>
              <TableCell>
                <Chip
                  label={row.operation}
                  color={row.operation === "Buy" ? "success" : "error"}
                  size="small"
                />
              </TableCell>
              <TableCell>{row.symbol}</TableCell>
              <TableCell>
                <Chip label={row.status} color="warning" size="small" />
              </TableCell>
              <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                {row.description}
              </TableCell>
              <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                {row.qty}
              </TableCell>
              <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                {row.price.toFixed(2)}
              </TableCell>
              <TableCell sx={{ display: { xs: "none", md: "table-cell" } }}>
                {new Date(row.date).toLocaleDateString()}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}