import { useState } from 'react';

function ComponenteResultado({ producto, valor, cantidad }) {
  const totalSinDescuento = valor * cantidad;
  let totalAPagar = totalSinDescuento;
  let tieneDescuento = false;

  if (cantidad >= 3) {
    totalAPagar = totalSinDescuento * 0.90;
    tieneDescuento = true;
  }

  return (
    <div style={{ border: '2px solid #ccc', padding: '20px', borderRadius: '8px', minWidth: '250px' }}>
      <h3>Resumen de Compra</h3>
      <p>Producto: {producto || '---'}</p>
      <p style={{ color: tieneDescuento ? 'green' : 'red', fontWeight: 'bold' }}>
        Total a Pagar: ${totalAPagar}
      </p>
      <p>
        {tieneDescuento ? 'Descuento aplicado (10%)' : 'Sin descuento'}
      </p>
    </div>
  );
}

export default function App() {
  const [nombre, setNombre] = useState('');
  const [precio, setPrecio] = useState(0);
  const [cantidad, setCantidad] = useState(0);

  return (
    <div style={{ display: 'flex', gap: '40px', padding: '40px' }}>
      <div>
        <h2>Componente Datos</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div>
            <label>Nombre(s) Producto(s): </label>
            <input 
              type="text" 
              value={nombre} 
              onChange={(e) => setNombre(e.target.value)} 
            />
          </div>
          <div>
            <label>Valor: </label>
            <input 
              type="number" 
              value={precio} 
              onChange={(e) => setPrecio(Number(e.target.value))} 
            />
          </div>
          <div>
            <label>Cantidad: </label>
            <input 
              type="number" 
              value={cantidad} 
              onChange={(e) => setCantidad(Number(e.target.value))} 
            />
          </div>
        </div>
      </div>

      <ComponenteResultado 
        producto={nombre} 
        valor={precio} 
        cantidad={cantidad} 
      />
    </div>
  );
}