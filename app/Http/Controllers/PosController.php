<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class PosController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Pos/Index', [
            'products' => $this->demoProducts(),
        ]);
    }

    public function products(): Response
    {
        $rows = array_map(
            fn (array $product): array => [
                $product['name'],
                $product['category'],
                $product['barcode'],
                $product['stock'].' und.',
                '$ '.number_format($product['price'], 0, ',', '.'),
            ],
            $this->demoProducts(),
        );

        return Inertia::render('Pos/Section', [
            'title' => 'Productos e inventario',
            'description' => 'Consulta rápida de existencias y precios de venta.',
            'stats' => [
                ['label' => 'Productos activos', 'value' => '248', 'note' => 'En 6 categorías'],
                ['label' => 'Stock bajo', 'value' => '08', 'note' => 'Requieren revisión'],
                ['label' => 'Valor del inventario', 'value' => '$ 8.420.500', 'note' => 'Estimado de demostración'],
            ],
            'columns' => ['Producto', 'Categoría', 'Código de barras', 'Existencia', 'Precio'],
            'rows' => $rows,
        ]);
    }

    public function sales(): Response
    {
        return Inertia::render('Pos/Section', [
            'title' => 'Ventas y cierre de caja',
            'description' => 'Resumen de movimientos registrados en el turno actual.',
            'stats' => [
                ['label' => 'Ventas del turno', 'value' => '18', 'note' => 'Desde las 08:00 a. m.'],
                ['label' => 'Total vendido', 'value' => '$ 684.350', 'note' => 'Datos de demostración'],
                ['label' => 'Efectivo en caja', 'value' => '$ 512.800', 'note' => 'Apertura: $ 100.000'],
            ],
            'columns' => ['Comprobante', 'Hora', 'Cliente', 'Método de pago', 'Total'],
            'rows' => [
                ['# V-00128', '10:42 a. m.', 'Cliente ocasional', 'Efectivo', '$ 32.450'],
                ['# V-00127', '10:18 a. m.', 'Laura Martínez', 'Nequi', '$ 56.900'],
                ['# V-00126', '09:56 a. m.', 'Cliente ocasional', 'Datáfono', '$ 18.200'],
                ['# V-00125', '09:31 a. m.', 'Carlos Gómez', 'Efectivo', '$ 74.600'],
            ],
        ]);
    }

    public function customers(): Response
    {
        return Inertia::render('Pos/Section', [
            'title' => 'Clientes',
            'description' => 'Directorio de clientes frecuentes del minimercado.',
            'stats' => [
                ['label' => 'Clientes registrados', 'value' => '126', 'note' => 'Directorio de demostración'],
                ['label' => 'Compras este mes', 'value' => '84', 'note' => 'Clientes frecuentes'],
                ['label' => 'Puntos acumulados', 'value' => '3.240', 'note' => 'Programa de fidelidad'],
            ],
            'columns' => ['Nombre', 'Celular', 'Tipo', 'Puntos', 'Última compra'],
            'rows' => [
                ['Laura Martínez', '300 456 7821', 'Frecuente', '420', 'Hoy'],
                ['Carlos Gómez', '310 628 1430', 'Frecuente', '285', 'Hoy'],
                ['Ana Rodríguez', '315 904 2276', 'Mayorista', '810', 'Ayer'],
                ['Andrés Torres', '301 550 1938', 'Frecuente', '165', '24 nov.'],
            ],
        ]);
    }

    /**
     * @return array<int, array{id: int, name: string, category: string, barcode: string, price: int, stock: int, icon: string, taxable: bool}>
     */
    private function demoProducts(): array
    {
        return [
            ['id' => 1, 'name' => 'Arroz Diana', 'category' => 'Abarrotes', 'barcode' => '7702090010012', 'price' => 4800, 'stock' => 24, 'icon' => '🍚', 'taxable' => false],
            ['id' => 2, 'name' => 'Aceite vegetal', 'category' => 'Abarrotes', 'barcode' => '7702090010029', 'price' => 9900, 'stock' => 16, 'icon' => '🫗', 'taxable' => true],
            ['id' => 3, 'name' => 'Fríjol cargamanto', 'category' => 'Abarrotes', 'barcode' => '7702090010036', 'price' => 7200, 'stock' => 18, 'icon' => '🫘', 'taxable' => false],
            ['id' => 4, 'name' => 'Leche entera 1 L', 'category' => 'Lácteos', 'barcode' => '7702090010043', 'price' => 4200, 'stock' => 12, 'icon' => '🥛', 'taxable' => false],
            ['id' => 5, 'name' => 'Queso campesino', 'category' => 'Lácteos', 'barcode' => '7702090010050', 'price' => 12800, 'stock' => 8, 'icon' => '🧀', 'taxable' => false],
            ['id' => 6, 'name' => 'Yogur de fresa', 'category' => 'Lácteos', 'barcode' => '7702090010067', 'price' => 3500, 'stock' => 20, 'icon' => '🥣', 'taxable' => true],
            ['id' => 7, 'name' => 'Aguacate Hass', 'category' => 'Fruver', 'barcode' => '7702090010074', 'price' => 2800, 'stock' => 14, 'icon' => '🥑', 'taxable' => false],
            ['id' => 8, 'name' => 'Banano por unidad', 'category' => 'Fruver', 'barcode' => '7702090010081', 'price' => 700, 'stock' => 32, 'icon' => '🍌', 'taxable' => false],
            ['id' => 9, 'name' => 'Gaseosa Colombiana 1.5 L', 'category' => 'Bebidas', 'barcode' => '7702090010098', 'price' => 6800, 'stock' => 10, 'icon' => '🥤', 'taxable' => true],
            ['id' => 10, 'name' => 'Agua sin gas 600 ml', 'category' => 'Bebidas', 'barcode' => '7702090010104', 'price' => 2200, 'stock' => 25, 'icon' => '💧', 'taxable' => true],
            ['id' => 11, 'name' => 'Jabón líquido', 'category' => 'Aseo', 'barcode' => '7702090010111', 'price' => 11500, 'stock' => 7, 'icon' => '🧴', 'taxable' => true],
            ['id' => 12, 'name' => 'Pechuga de pollo 500 g', 'category' => 'Carnes', 'barcode' => '7702090010128', 'price' => 14500, 'stock' => 9, 'icon' => '🍗', 'taxable' => false],
        ];
    }
}
