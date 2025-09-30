import { NextResponse } from 'next/server';

// Simulación de base de datos
const sampleData = [
  { id: 1, name: 'Producto A', price: 29.99, category: 'Electrónicos' },
  { id: 2, name: 'Producto B', price: 19.99, category: 'Hogar' },
  { id: 3, name: 'Producto C', price: 39.99, category: 'Deportes' },
  { id: 4, name: 'Producto D', price: 24.99, category: 'Libros' },
  { id: 5, name: 'Producto E', price: 34.99, category: 'Ropa' },
];

export async function GET() {
  try {
    // Simular delay de red
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Agregar timestamp y datos dinámicos
    const responseData = sampleData.map(item => ({
      ...item,
      timestamp: new Date().toISOString(),
      inStock: Math.random() > 0.3,
      rating: (Math.random() * 5).toFixed(1),
    }));

    return NextResponse.json(responseData);
  } catch (error) {
    console.error('Error interno del servidor:', error);
    return NextResponse.json(
      { error: 'Error interno del servidor' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Procesar datos recibidos
    const newData = {
      id: Date.now(),
      ...body,
      timestamp: new Date().toISOString(),
      processed: true,
    };

    // Aquí normalmente guardarías en una base de datos
    console.log('Datos recibidos:', newData);

    return NextResponse.json({
      success: true,
      data: newData,
      message: 'Datos guardados exitosamente',
    });
  } catch (error) {
    console.error('Error procesando la solicitud:', error);
    return NextResponse.json(
      { error: 'Error procesando la solicitud' },
      { status: 400 }
    );
  }
}