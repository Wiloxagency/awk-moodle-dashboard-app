import { Box, Typography, Paper, Table, TableHead, TableRow, TableCell, TableBody, TableContainer, Stack, Link, FormControl, RadioGroup, FormControlLabel, Radio, Select, MenuItem, InputLabel } from "@mui/material";
import { useState } from "react";

const instancias = [
  { id: 1, nombre: "Catalejo Digital", url: "https://catalejodigital.com" },
  { id: 2, nombre: "Adalid", url: "https://plataforma-adalid.grupoaspasia.com" },
  { id: 3, nombre: "Campo Alegre", url: "https://plataforma-campoalegre.grupoaspasia.com" },
  { id: 4, nombre: "Instituto Europa", url: "https://plataforma-institutoeuropa.grupoaspasia.com" },
];

const cursos = [
  { id: 1, curso: "IFCT0049 CHATGPT E INTELIGENCIA ARTIFICIAL", categoria: "Comercial", ultimaActualizacion: "27/10/2025" },
  { id: 2, curso: "Creación, programación y diseño de páginas web", categoria: "Comercial", ultimaActualizacion: "28/10/2025" },
  { id: 3, curso: "Social media marketing y gestión de la reputación on line", categoria: "Comercial", ultimaActualizacion: "28/10/2025" },
];

export default function ActualizacionCursos() {
  const rowSx = { '&:nth-of-type(odd)': { backgroundColor: '#f9fafb' }, '&:hover': { backgroundColor: '#eef5ff' } } as const;
  const [origen, setOrigen] = useState<string>('Catalejo Digital');
  const [modo, setModo] = useState<string>('plantilla');

  return (
    <Stack spacing={4}>
      <Box>
        <FormControl sx={{ minWidth: 280 }}>
          <InputLabel id="origen-label">Seleccione la instancia origen</InputLabel>
          <Select
            labelId="origen-label"
            label="Seleccione la instancia origen"
            value={origen}
            onChange={(e) => setOrigen(e.target.value as string)}
          >
            <MenuItem value="Catalejo Digital">Catalejo Digital</MenuItem>
            <MenuItem value="Adalid">Adalid</MenuItem>
            <MenuItem value="Campo Alegre">Campo Alegre</MenuItem>
            <MenuItem value="Instituto Europa">Instituto Europa</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <Box>
        <Typography variant="h5" gutterBottom> Cursos en Línea </Typography>
        <FormControl sx={{ mb: 2 }}>
          <RadioGroup row name="cursos-mode" value={modo} onChange={(e) => setModo(e.target.value)}>
            <FormControlLabel value="plantilla" control={<Radio />} label="Crear plantilla de Curso" />
            <FormControlLabel value="respaldo" control={<Radio />} label="Usar respaldo existente" />
          </RadioGroup>
        </FormControl>
        <TableContainer component={Paper} sx={{ maxWidth: 860 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Curso</TableCell>
                <TableCell>Categoría</TableCell>
                <TableCell>Última Actualización</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {cursos.map((c) => (
                <TableRow key={c.id} sx={rowSx}>
                  <TableCell>{c.curso}</TableCell>
                  <TableCell>{c.categoria}</TableCell>
                  <TableCell>{c.ultimaActualizacion}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>

      <Box>
        <Typography variant="h5" gutterBottom> Instancias Moodle </Typography>
        <TableContainer component={Paper} sx={{ maxWidth: 860 }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell>URL</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {instancias.map((i) => (
                <TableRow key={i.id} sx={rowSx}>
                  <TableCell>{i.nombre}</TableCell>
                  <TableCell>
                    <Link href={i.url} target="_blank" rel="noopener noreferrer">{i.url}</Link>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Stack>
  );
}
