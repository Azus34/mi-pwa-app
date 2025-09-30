import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { message, title, delay } = await request.json();
    
    // Simular procesamiento
    if (delay) {
      await new Promise(resolve => setTimeout(resolve, delay * 1000));
    }

    // En una aplicación real, aquí enviarías notificaciones push reales
    // usando servicios como Firebase Cloud Messaging, etc.
    
    const notificationData = {
      id: Date.now(),
      title: title || 'Mi PWA',
      message: message || 'Notificación desde el servidor',
      timestamp: new Date().toISOString(),
      sent: true,
    };

    console.log('Notificación programada:', notificationData);

    return NextResponse.json({
      success: true,
      notification: notificationData,
      message: 'Notificación programada exitosamente',
    });
  } catch (error) {
    console.error('Error enviando notificación:', error);
    return NextResponse.json(
      { error: 'Error enviando notificación' },
      { status: 500 }
    );
  }
}