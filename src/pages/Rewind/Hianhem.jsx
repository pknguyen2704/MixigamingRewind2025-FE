import React, { useState } from "react";
import { Box, Typography, Paper, Dialog, DialogTitle, DialogContent, Grid, Tooltip, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { format, parse, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth } from "date-fns";
import { messages } from '~/data/hianhem';

// Chuyển messages thành Map cho lookup nhanh theo ngày
const messagesMap = messages.reduce((acc, msg) => {
  const date = format(parse(msg.time, "dd/MM/yyyy", new Date()), "yyyy-MM-dd");
  acc[date] = msg.content;
  return acc;
}, {});

const Hianhem = () => {
  const [selectedDate, setSelectedDate] = useState(null);

  const renderCalendar = (monthIndex) => {
    const today = new Date();
    const year = today.getFullYear();
    const monthStart = new Date(year, monthIndex, 1);
    const monthEnd = endOfMonth(monthStart);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const rows = [];
    let days = [];
    let day = startDate;

    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const key = format(day, "yyyy-MM-dd");
        const hasMessage = !!messagesMap[key];
        const isCurrentMonth = isSameMonth(day, monthStart);

        days.push(
          <Tooltip key={key} title={hasMessage ? messagesMap[key] : ""} arrow>
            <Paper
              sx={{
                width: 42,
                height: 42,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                bgcolor: hasMessage ? "error.main" : isCurrentMonth ? "grey.100" : "grey.50",
                color: hasMessage ? "common.white" : "text.primary",
                cursor: hasMessage ? "pointer" : "default",
                m: 0.3,
                borderRadius: "50%",
                transition: "transform 0.2s, box-shadow 0.2s",
                "&:hover": hasMessage
                  ? { transform: "scale(1.15)", boxShadow: 3 }
                  : {},
              }}
              onClick={() => hasMessage && setSelectedDate(key)}
            >
              {day.getDate()}
            </Paper>
          </Tooltip>
        );
        day = addDays(day, 1);
      }
      rows.push(
        <Box key={day} sx={{ display: "flex", justifyContent: "flex-start" }}>
          {days}
        </Box>
      );
      days = [];
    }

    return (
      <Box key={monthIndex} sx={{ mb: 4 }}>
        <Typography variant="subtitle1" sx={{ mb: 1, textAlign: "center", fontWeight: 600 }}>
          {format(monthStart, "MMMM yyyy")}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
          {["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d) => (
            <Box key={d} sx={{ width: 42, textAlign: "center", fontWeight: 500 }}>{d}</Box>
          ))}
        </Box>
        {rows}
      </Box>
    );
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Thống kê bài "hí anh em": {messages.length} bài
      </Typography>

      <Grid container spacing={2}>
        {[...Array(12)].map((_, idx) => (
          <Grid item xs={12} sm={6} md={4} key={idx}>
            {renderCalendar(idx)}
          </Grid>
        ))}
      </Grid>

      <Dialog
        open={!!selectedDate}
        onClose={() => setSelectedDate(null)}
        PaperProps={{
          sx: { borderRadius: 3, p: 2, minWidth: 300, maxWidth: 500 },
        }}
      >
        <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          {selectedDate}
          <IconButton onClick={() => setSelectedDate(null)} size="small">
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Typography sx={{ whiteSpace: "pre-line", fontSize: 16 }}>
            {selectedDate ? messagesMap[selectedDate] : ""}
          </Typography>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default Hianhem;
