import React, { useState, useMemo, useEffect } from "react";
import {
  Container,
  Typography,
  TextField,
  Button,
  Paper,
  MenuItem,
  Grid,
} from "@mui/material";
import { MOCK_ORDERS } from "./data/mockOrders";
import OrdersTable from "./components/OrdersTable";

export default function OrdersApp() {
  const [period, setPeriod] = useState("Transmission");
  const [status, setStatus] = useState("Waiting");
  const [from, setFrom] = useState("2023-01-01");
  const [to, setTo] = useState("2023-12-31");

  const PERIOD_STATUS_MAP: Record<string, string[]> = {
    Transmission: ["Waiting", "Retrying", "Failed"],
    Settlement: ["Completed", "Failed"],
    Retry: ["Retrying", "Failed"],
    Cancelled: ["Cancelled"],
  };

  const periodOptions = useMemo(
    () => Array.from(new Set(MOCK_ORDERS.map((o) => o.period))),
    []
  );

  const statusOptions = useMemo(() => {
    return PERIOD_STATUS_MAP[period] || [];
  }, [period]);

  const filtered = useMemo(() => {
    const fromTs = new Date(from).getTime();
    const toTs = new Date(to).getTime();
    return MOCK_ORDERS.filter((o) => {
      const t = new Date(o.date).getTime();
      return (
        t >= fromTs &&
        t <= toTs &&
        o.period === period &&
        o.status === status
      );
    });
  }, [from, to, period, status]);

  useEffect(() => {
    const validStatuses = PERIOD_STATUS_MAP[period] || [];
    if (!validStatuses.includes(status)) {
      setStatus(validStatuses[0] || "");
    }
  }, [period]);

  useEffect(() => {
    if (!periodOptions.includes(period)) {
      setPeriod(periodOptions[0] || "");
    }
  }, [periodOptions]);

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Orders – Search by Period, Status and Date
      </Typography>

      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container rowSpacing={2} columnSpacing={{ xs: 1, sm: 2, md: 3 }}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <TextField
              select
              label="Period"
              value={period}
              onChange={(e) => setPeriod(e.target.value)}
              fullWidth
            >
              {periodOptions.map((p) => (
                <MenuItem key={p} value={p}>
                  {p}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <TextField
              select
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              fullWidth
            >
              {statusOptions.map((s) => (
                <MenuItem key={s} value={s}>
                  {s}
                </MenuItem>
              ))}
            </TextField>
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <TextField
              type="date"
              label="From"
              InputLabelProps={{ shrink: true }}
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              fullWidth
            />
          </Grid>

          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <TextField
              type="date"
              label="To"
              InputLabelProps={{ shrink: true }}
              value={to}
              onChange={(e) => setTo(e.target.value)}
              fullWidth
            />
          </Grid>

          <Grid size={{ xs: 12 }}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={() =>
                console.log("Filter:", { period, status, from, to })
              }
            >
              Search
            </Button>
          </Grid>
        </Grid>
      </Paper>

      <OrdersTable data={filtered} />
    </Container>
  );
}