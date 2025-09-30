// Task 1: Fetch Data from API or mock function
// Task 2: Display Indicators (dashboard view with table and chart)
// Task 3: Add Filters (dropdowns for indicator and counties/MSAs)
// Task 4: Comparison Feature (side-by-side chart + table)

import React, { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  OutlinedInput,
  CardContent,
  Divider,
  useTheme,
  Fade,
  Paper,
  AppBar,
  Toolbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Card,
} from "@mui/material";
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from "recharts";

const INDICATORS = [
  { label: "Employment Rate", value: "employment_rate" },
  { label: "Housing Affordability", value: "housing_affordability" },
  { label: "Health Index", value: "health_index" },
  { label: "Economic Growth", value: "economic_growth" },
];

const COUNTIES = [
  "Tampa",
  "Miami",
  "Orlando",
  "Jacksonville",
  "Atlanta",
  "Charlotte",
  "Nashville",
  "Dallas",
  "Houston",
  "Austin",
];

// Mock API function (replace with real API as needed)
const fetchIndicatorData = async (indicator, counties) => {
  // Simulate API response
  return counties.map((county) => ({
    county,
    employment_rate: Math.round(Math.random() * 10 + 90),
    housing_affordability: Math.round(Math.random() * 50 + 50),
    health_index: Math.round(Math.random() * 30 + 70),
    economic_growth: Math.round(Math.random() * 5 + 2),
  }));
};

function App() {
  const theme = useTheme();
  const [indicator, setIndicator] = useState(INDICATORS[0].value);
  const [selectedCounties, setSelectedCounties] = useState([COUNTIES[0]]);
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchIndicatorData(indicator, selectedCounties).then(setData);
  }, [indicator, selectedCounties]);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        width: "100vw",
        background: "linear-gradient(135deg, #e3f0ff 0%, #f8faff 100%)",
        pb: 4,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        boxShadow: "0 8px 32px 0 rgba(31, 38, 135, 0.12)",
      }}
    >
      <AppBar position="static" color="primary" elevation={2}>
        <Toolbar>
          <Typography
            variant="h5"
            sx={{
              flexGrow: 1,
              fontWeight: 700,
              letterSpacing: 1,
              textAlign: "center",
            }}
          >
            SOTR Dashboard
          </Typography>
        </Toolbar>
      </AppBar>
      <Container
        maxWidth="md"
        sx={{
          py: 6,
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 5,
        }}
      >
        <Fade in timeout={700}>
          <Card
            sx={{
              mb: 4,
              boxShadow: 6,
              borderRadius: 16,
              background: "rgba(255,255,255,0.95)",
              minHeight: 180,
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                gutterBottom
                align="center"
                sx={{
                  fontWeight: 700,
                  color: theme.palette.primary.main,
                  letterSpacing: 1,
                }}
              >
                Select Indicator & Counties/MSAs
              </Typography>
              <Divider sx={{ mb: 2 }} />
              <Box
                sx={{
                  display: "flex",
                  flexWrap: "nowrap",
                  gap: 3,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <FormControl sx={{ minWidth: 200 }}>
                  <InputLabel>Indicator</InputLabel>
                  <Select
                    value={indicator}
                    label="Indicator"
                    onChange={(e) => setIndicator(e.target.value)}
                    sx={{ borderRadius: 2, "&:hover": { boxShadow: 2 } }}
                  >
                    {INDICATORS.map((opt) => (
                      <MenuItem
                        key={opt.value}
                        value={opt.value}
                        sx={{
                          borderRadius: 2,
                          "&:hover": { bgcolor: "#e3f0ff" },
                        }}
                      >
                        {opt.label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <FormControl sx={{ minWidth: 300 }}>
                  <InputLabel>Counties/MSAs</InputLabel>
                  <Select
                    multiple
                    value={selectedCounties}
                    onChange={(e) =>
                      setSelectedCounties(
                        typeof e.target.value === "string"
                          ? e.target.value.split(",")
                          : e.target.value
                      )
                    }
                    input={<OutlinedInput label="Counties/MSAs" />}
                    renderValue={(selected) => selected.join(", ")}
                    sx={{ borderRadius: 2, "&:hover": { boxShadow: 2 } }}
                    MenuProps={{
                      PaperProps: {
                        style: {
                          maxHeight: 320,
                          width: 260,
                        },
                      },
                    }}
                  >
                    {COUNTIES.map((county) => (
                      <MenuItem
                        key={county}
                        value={county}
                        sx={{
                          borderRadius: 2,
                          "&:hover": { bgcolor: "#e3f0ff" },
                        }}
                      >
                        <Checkbox
                          checked={selectedCounties.indexOf(county) > -1}
                        />
                        <ListItemText primary={county} />
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                {/* Removed Selected Places chip display from indicator selection card */}
              </Box>
            </CardContent>
          </Card>
        </Fade>
        <Fade in timeout={900}>
          <Card
            sx={{
              mb: 4,
              boxShadow: 6,
              borderRadius: 16,
              background: "rgba(255,255,255,0.97)",
              minHeight: 320,
              width: "100%",
              maxWidth: 800,
              mx: "auto",
              overflow: "visible",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              p: 2,
            }}
          >
            <CardContent>
              <Typography
                variant="h5"
                gutterBottom
                align="center"
                sx={{
                  fontWeight: 700,
                  color: theme.palette.primary.main,
                  letterSpacing: 1,
                }}
              >
                {INDICATORS.find((i) => i.value === indicator).label} Comparison
              </Typography>
              <Divider sx={{ mb: 2 }} />
              {data.length === 0 ? (
                <Box sx={{ py: 6, textAlign: "center", color: "#aaa" }}>
                  <Typography variant="body1">
                    No data to display. Please select counties/MSAs.
                  </Typography>
                </Box>
              ) : (
                <>
                  {/* Selected Places at the top */}
                  <Box sx={{ mb: 4, textAlign: "center" }}>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontWeight: 600,
                        color: theme.palette.primary.main,
                      }}
                    >
                      Selected Places:
                    </Typography>
                    <Box
                      sx={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 1,
                        justifyContent: "center",
                        mt: 1,
                      }}
                    >
                      {selectedCounties.map((county) => (
                        <Box
                          key={county}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            px: 2,
                            py: 0.5,
                            bgcolor: "#e3f0ff",
                            color: "#1976d2",
                            borderRadius: 2,
                            fontWeight: 600,
                            fontSize: 16,
                            boxShadow: 1,
                          }}
                        >
                          {county}
                          <Box
                            component="span"
                            sx={{
                              ml: 1,
                              cursor: "pointer",
                              color: "#1976d2",
                              fontWeight: 700,
                              fontSize: 18,
                              transition: "color 0.2s",
                              "&:hover": { color: "#d32f2f" },
                            }}
                            onClick={() => {
                              const newSelected = selectedCounties.filter(
                                (c) => c !== county
                              );
                              setSelectedCounties(newSelected);
                            }}
                            aria-label={`Remove ${county}`}
                          >
                            ×
                          </Box>
                        </Box>
                      ))}
                    </Box>
                  </Box>
                  {/* Graph and Table side by side */}
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1.2fr 1fr",
                      gap: 1,
                      alignItems: "center",
                      justifyContent: "center",
                      width: "100%",
                      maxWidth: 700,
                      mx: "auto",
                      p: 0,
                    }}
                  >
                    {/* Chart on the left */}
                    <Box
                      sx={{
                        width: "100%",
                        minWidth: 320,
                        maxWidth: 500,
                        overflowX: "hidden",
                        pb: 0,
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        height: 320,
                      }}
                    >
                      {selectedCounties.length > 1 ? (
                        <BarChart
                          width={Math.min(480, 70 * selectedCounties.length)}
                          height={300}
                          data={data}
                          margin={{ top: 20, right: 20, left: 0, bottom: 40 }}
                          barSize={22}
                        >
                          <XAxis
                            dataKey="county"
                            tick={{
                              fontSize: 14,
                              angle: 45,
                              textAnchor: "start",
                            }}
                            interval={0}
                            height={60}
                          />
                          <YAxis tick={{ fontSize: 16 }} />
                          <Tooltip wrapperStyle={{ fontSize: 16 }} />
                          <Legend wrapperStyle={{ fontSize: 16 }} />
                          <Bar
                            dataKey={indicator}
                            fill={theme.palette.primary.main}
                            radius={[8, 8, 0, 0]}
                          />
                        </BarChart>
                      ) : (
                        <BarChart
                          width={500}
                          height={340}
                          data={data}
                          margin={{ top: 20, right: 20, left: 0, bottom: 10 }}
                          barSize={44}
                        >
                          <XAxis
                            dataKey="county"
                            tick={{ fontSize: 16 }}
                            interval={0}
                            angle={0}
                          />
                          <YAxis tick={{ fontSize: 16 }} />
                          <Tooltip wrapperStyle={{ fontSize: 16 }} />
                          <Legend wrapperStyle={{ fontSize: 16 }} />
                          <Bar
                            dataKey={indicator}
                            fill={theme.palette.primary.main}
                            radius={[8, 8, 0, 0]}
                          />
                        </BarChart>
                      )}
                    </Box>
                    {/* Table on the right */}
                    <Box
                      sx={{
                        width: "100%",
                        minWidth: 200,
                        pb: 0,
                        ml: 0,
                        overflowX: "visible",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {selectedCounties.length > 1 && (
                        <Box sx={{ textAlign: "center" }}>
                          <TableContainer
                            component={Paper}
                            sx={{
                              mx: "auto",
                              borderRadius: 2,
                              boxShadow: 1,
                              overflowX: "visible",
                              display: "block",
                            }}
                          >
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell
                                    sx={{
                                      fontWeight: 700,
                                      background: "#e3f0ff",
                                    }}
                                  >
                                    Place
                                  </TableCell>
                                  <TableCell
                                    sx={{
                                      fontWeight: 700,
                                      background: "#e3f0ff",
                                    }}
                                    align="center"
                                  >
                                    Value
                                  </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {selectedCounties.map((county) => {
                                  const row = data.find(
                                    (d) => d.county === county
                                  );
                                  return (
                                    <TableRow key={county}>
                                      <TableCell sx={{ fontWeight: 600 }}>
                                        {county}
                                      </TableCell>
                                      <TableCell align="center">
                                        {row ? row[indicator] : "-"}
                                      </TableCell>
                                    </TableRow>
                                  );
                                })}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </Box>
                      )}
                      {selectedCounties.length === 1 && (
                        <Box sx={{ textAlign: "center", mt: 2 }}>
                          <TableContainer
                            component={Paper}
                            sx={{
                              maxWidth: 300,
                              mx: "auto",
                              borderRadius: 2,
                              boxShadow: 1,
                            }}
                          >
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell
                                    sx={{
                                      fontWeight: 700,
                                      background: "#e3f0ff",
                                    }}
                                    align="center"
                                  >
                                    Value
                                  </TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {selectedCounties.map((county) => {
                                  const row = data.find(
                                    (d) => d.county === county
                                  );
                                  return (
                                    <TableRow key={county}>
                                      <TableCell
                                        align="center"
                                        sx={{ fontWeight: 600 }}
                                      >
                                        {row ? row[indicator] : "-"}
                                      </TableCell>
                                    </TableRow>
                                  );
                                })}
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </Box>
                      )}
                    </Box>
                  </Box>
                </>
              )}
            </CardContent>
          </Card>
        </Fade>
      </Container>
      <Box
        sx={{
          width: "100%",
          mt: 8,
          py: 2,
          bgcolor: "#e3f0ff",
          textAlign: "center",
          borderTop: "1px solid #cfd8dc",
        }}
      >
        <Typography variant="body2" color="text.secondary">
          &copy; {new Date().getFullYear()} SOTR Dashboard &mdash; Professional
          Web Demo
        </Typography>
      </Box>
    </Box>
  );
}

export default App;
