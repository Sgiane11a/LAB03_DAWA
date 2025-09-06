const http = require('http');
const ExcelJS = require('exceljs');
const PORT = 3000;
const productos = ['Celular', 'Audífonos', 'Tablet', 'Computadora'];
const server = http.createServer(async (req, res) => {
  if (req.url === '/reportes') {
    try {
      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet('Ventas');

      worksheet.columns = [
        { header: 'Producto', key: 'producto', width: 20 },
        { header: 'Cantidad', key: 'cantidad', width: 10 },
        { header: 'Precio', key: 'precio', width: 10 }
      ];

      productos.forEach(producto => {
        worksheet.addRow({
          producto,
          cantidad: Math.floor(Math.random() * 100) + 1,
          precio: (Math.random() * 100).toFixed(2)
        });
      });

      res.writeHead(200, {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="reporte_ventas.xlsx"'
      });

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end('Error generando el reporte');
    }
  } else {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('Visita /reportes para descargar el Excel');
  }
});

server.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
