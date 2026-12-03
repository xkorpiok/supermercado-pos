import PosLayout, { Icon } from '@/Layouts/PosLayout';
import { Head } from '@inertiajs/react';
import { useMemo, useState } from 'react';

const categories = [
    'Todos',
    'Abarrotes',
    'Lácteos',
    'Fruver',
    'Bebidas',
    'Aseo',
    'Carnes',
];

const categoryStyles = {
    Abarrotes: 'bg-amber-50',
    'Lácteos': 'bg-sky-50',
    Fruver: 'bg-lime-50',
    Bebidas: 'bg-cyan-50',
    Aseo: 'bg-violet-50',
    Carnes: 'bg-rose-50',
};

const currency = (amount) =>
    new Intl.NumberFormat('es-CO', {
        style: 'currency',
        currency: 'COP',
        maximumFractionDigits: 0,
    }).format(amount);

function ProductCard({ product, onAdd }) {
    const lowStock = product.stock < 10;

    return (
        <article className="group flex min-h-[188px] flex-col rounded-2xl border border-slate-200/80 bg-white p-3.5 transition hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-lg hover:shadow-slate-200/60">
            <div
                className={`relative flex h-[82px] items-center justify-center rounded-xl ${categoryStyles[product.category] || 'bg-slate-50'}`}
            >
                <span className="text-[37px] leading-none" aria-hidden="true">
                    {product.icon}
                </span>
                <span className="absolute right-2 top-2 rounded-md bg-white/85 px-1.5 py-1 text-[9px] font-bold uppercase tracking-wide text-slate-500">
                    {product.category}
                </span>
            </div>
            <div className="mt-3 flex flex-1 flex-col">
                <h3 className="line-clamp-1 text-xs font-semibold text-slate-800">
                    {product.name}
                </h3>
                <div className="mt-1 flex items-center justify-between gap-2">
                    <span className="text-sm font-bold tracking-tight text-slate-900">
                        {currency(product.price)}
                    </span>
                    <span
                        className={`text-[10px] font-medium ${lowStock ? 'text-amber-700' : 'text-slate-400'}`}
                    >
                        {product.stock} disp.
                    </span>
                </div>
                <button
                    type="button"
                    onClick={() => onAdd(product)}
                    disabled={product.stock <= 0}
                    className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 py-2 text-[11px] font-semibold text-slate-700 transition hover:border-emerald-600 hover:bg-emerald-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                    <Icon name="plus" className="h-3.5 w-3.5" />
                    Agregar
                </button>
            </div>
        </article>
    );
}

function ReceiptModal({ ticket, onClose }) {
    if (!ticket) {
        return null;
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/45 p-4 backdrop-blur-sm">
            <div className="print:hidden absolute inset-0" onClick={onClose} />
            <div className="print:hidden relative z-10 w-full max-w-[440px] overflow-hidden rounded-3xl bg-white shadow-2xl">
                <div className="flex items-center justify-between border-b border-slate-100 px-6 py-5">
                    <div>
                        <h2 className="text-base font-bold text-slate-900">
                            Venta completada
                        </h2>
                        <p className="mt-1 text-xs text-slate-500">
                            El comprobante está listo para imprimir.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Cerrar recibo"
                        className="rounded-full p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                    >
                        <Icon name="close" className="h-5 w-5" />
                    </button>
                </div>
                <div className="max-h-[65vh] overflow-y-auto p-6">
                    <Receipt ticket={ticket} />
                </div>
                <div className="flex gap-3 border-t border-slate-100 px-6 py-4">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 rounded-xl border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                    >
                        Cerrar
                    </button>
                    <button
                        type="button"
                        onClick={() => window.print()}
                        className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-xs font-bold text-white transition hover:bg-emerald-700"
                    >
                        <Icon name="print" className="h-4 w-4" />
                        Imprimir ticket
                    </button>
                </div>
            </div>
            <div className="receipt-printable hidden">
                <Receipt ticket={ticket} />
            </div>
        </div>
    );
}

function Receipt({ ticket }) {
    return (
        <div className="mx-auto max-w-[300px] font-mono text-[11px] text-slate-800">
            <div className="text-center">
                <p className="text-lg font-bold tracking-wide">LA ESQUINA</p>
                <p>Minimercado · NIT 901.245.780-1</p>
                <p>Cra. 15 # 82-21 · Bogotá, Colombia</p>
                <p className="mt-3 border-y border-dashed border-slate-300 py-2">
                    COMPROBANTE DE VENTA {ticket.number}
                </p>
                <p className="mt-2">{ticket.date}</p>
                <p>Cajera: Camila Rojas</p>
            </div>
            <div className="my-3 border-b border-dashed border-slate-300 pb-2">
                {ticket.items.map((item) => (
                    <div
                        key={item.product.id}
                        className="flex justify-between gap-2 py-1"
                    >
                        <span>
                            {item.quantity} x {item.product.name}
                        </span>
                        <span>
                            {currency(item.product.price * item.quantity)}
                        </span>
                    </div>
                ))}
            </div>
            <div className="space-y-1">
                <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span>{currency(ticket.subtotal)}</span>
                </div>
                <div className="flex justify-between">
                    <span>IVA</span>
                    <span>{currency(ticket.tax)}</span>
                </div>
                <div className="flex justify-between border-t border-dashed border-slate-300 pt-2 text-sm font-bold">
                    <span>TOTAL</span>
                    <span>{currency(ticket.total)}</span>
                </div>
                <div className="flex justify-between pt-1">
                    <span>Pago · {ticket.paymentLabel}</span>
                    <span>{currency(ticket.received)}</span>
                </div>
                {ticket.paymentLabel === 'Efectivo' && (
                    <div className="flex justify-between">
                        <span>Devuelta</span>
                        <span>{currency(ticket.change)}</span>
                    </div>
                )}
            </div>
            <p className="mt-5 text-center">¡Gracias por tu compra!</p>
            <p className="mt-1 text-center">Conserva este comprobante.</p>
        </div>
    );
}

export default function Index({ products }) {
    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('Todos');
    const [cart, setCart] = useState({});
    const [paymentMethod, setPaymentMethod] = useState('Efectivo');
    const [receivedAmount, setReceivedAmount] = useState('');
    const [message, setMessage] = useState('');
    const [ticket, setTicket] = useState(null);

    const filteredProducts = useMemo(() => {
        const query = search.trim().toLocaleLowerCase('es-CO');

        return products.filter((product) => {
            const matchesCategory =
                category === 'Todos' || product.category === category;
            const matchesSearch =
                !query ||
                product.name.toLocaleLowerCase('es-CO').includes(query) ||
                product.barcode.includes(query);

            return matchesCategory && matchesSearch;
        });
    }, [category, products, search]);

    const cartItems = Object.values(cart);
    const subtotal = cartItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0,
    );
    const taxableSubtotal = cartItems.reduce(
        (sum, item) =>
            sum +
            (item.product.taxable ? item.product.price * item.quantity : 0),
        0,
    );
    const tax = Math.round(taxableSubtotal * 0.19);
    const total = subtotal + tax;
    const received = Number(receivedAmount) || 0;
    const change = Math.max(received - total, 0);
    const canCharge =
        cartItems.length > 0 &&
        (paymentMethod !== 'Efectivo' || received >= total);

    function addToCart(product) {
        const currentQuantity = cart[product.id]?.quantity || 0;

        if (currentQuantity >= product.stock) {
            setMessage(`No hay más unidades disponibles de ${product.name}.`);
            return;
        }

        setMessage('');
        setCart((currentCart) => {
            const latestQuantity = currentCart[product.id]?.quantity || 0;

            if (latestQuantity >= product.stock) {
                return currentCart;
            }

            return {
                ...currentCart,
                [product.id]: {
                    product,
                    quantity: latestQuantity + 1,
                },
            };
        });
    }

    function changeQuantity(productId, amount) {
        const currentItem = cart[productId];

        if (!currentItem) {
            return;
        }

        if (currentItem.quantity + amount > currentItem.product.stock) {
            setMessage(`Stock máximo: ${currentItem.product.stock} unidades.`);
            return;
        }

        setMessage('');
        setCart((currentCart) => {
            const item = currentCart[productId];

            if (!item) {
                return currentCart;
            }

            const quantity = item.quantity + amount;

            if (quantity <= 0) {
                const nextCart = { ...currentCart };
                delete nextCart[productId];

                return nextCart;
            }

            if (quantity > item.product.stock) {
                return currentCart;
            }

            return {
                ...currentCart,
                [productId]: { ...item, quantity },
            };
        });
    }

    function removeFromCart(productId) {
        setCart((currentCart) => {
            const nextCart = { ...currentCart };
            delete nextCart[productId];

            return nextCart;
        });
    }

    function handleSearchKeyDown(event) {
        if (event.key !== 'Enter') {
            return;
        }

        const barcode = search.trim();
        const exactProduct = products.find(
            (product) => product.barcode === barcode,
        );

        if (exactProduct) {
            addToCart(exactProduct);
            setSearch('');
        }
    }

    function chargeSale() {
        if (!canCharge) {
            return;
        }

        const paymentLabels = {
            Efectivo: 'Efectivo',
            Tarjeta: 'Datáfono / Tarjeta',
            Transferencia: 'Nequi / Transferencia',
        };

        setTicket({
            number: `V-${String(Date.now()).slice(-6)}`,
            date: new Intl.DateTimeFormat('es-CO', {
                dateStyle: 'medium',
                timeStyle: 'short',
            }).format(new Date()),
            items: cartItems.map((item) => ({ ...item })),
            subtotal,
            tax,
            total,
            paymentLabel: paymentLabels[paymentMethod],
            received: paymentMethod === 'Efectivo' ? received : total,
            change: paymentMethod === 'Efectivo' ? change : 0,
        });
        setCart({});
        setReceivedAmount('');
        setMessage('');
    }

    return (
        <PosLayout>
            <Head title="Caja / POS" />
            <div className="mx-auto max-w-[1600px]">
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <div className="mb-1.5 flex items-center gap-2">
                            <span className="h-2 w-2 rounded-full bg-emerald-500" />
                            <p className="text-[11px] font-semibold uppercase tracking-[0.15em] text-emerald-700">
                                Punto de venta · Caja principal
                            </p>
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight text-slate-900">
                            Caja / POS
                        </h1>
                        <p className="mt-1 text-sm text-slate-500">
                            Busca tus productos y prepara una nueva venta.
                        </p>
                    </div>
                    <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-600 sm:flex">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Turno activo
                        <span className="text-slate-300">·</span>
                        Caja #01
                    </div>
                </div>

                <div className="grid items-start gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
                    <section className="min-w-0 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm shadow-slate-200/40 sm:p-5">
                        <div className="flex flex-col gap-4">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-sm font-bold text-slate-900">
                                        Catálogo rápido
                                    </h2>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {filteredProducts.length} productos disponibles
                                    </p>
                                </div>
                                <span className="rounded-lg bg-slate-50 px-2.5 py-1.5 text-[10px] font-medium text-slate-500">
                                    Escanea o escribe el código de barras
                                </span>
                            </div>
                            <label className="relative block">
                                <Icon
                                    name="search"
                                    className="pointer-events-none absolute left-3.5 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-slate-400"
                                />
                                <input
                                    autoFocus
                                    type="search"
                                    value={search}
                                    onChange={(event) => setSearch(event.target.value)}
                                    onKeyDown={handleSearchKeyDown}
                                    placeholder="Buscar por nombre o código de barras..."
                                    aria-label="Buscar productos por nombre o código de barras"
                                    className="h-11 w-full rounded-xl border-slate-200 bg-slate-50/70 pl-11 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-emerald-500/20"
                                />
                            </label>
                            <div
                                aria-label="Filtrar por categoría"
                                className="flex gap-2 overflow-x-auto pb-1"
                            >
                                {categories.map((item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => setCategory(item)}
                                        className={`shrink-0 rounded-full px-3.5 py-2 text-[11px] font-semibold transition ${
                                            category === item
                                                ? 'bg-slate-900 text-white'
                                                : 'bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-800'
                                        }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {message && (
                            <p
                                role="status"
                                className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800"
                            >
                                {message}
                            </p>
                        )}

                        {filteredProducts.length > 0 ? (
                            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-4">
                                {filteredProducts.map((product) => (
                                    <ProductCard
                                        key={product.id}
                                        product={product}
                                        onAdd={addToCart}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="mt-4 flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-5 text-center">
                                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-slate-400 shadow-sm">
                                    <Icon name="search" className="h-5 w-5" />
                                </span>
                                <p className="mt-3 text-sm font-semibold text-slate-700">
                                    No encontramos productos
                                </p>
                                <p className="mt-1 text-xs text-slate-500">
                                    Prueba con otro nombre, código o categoría.
                                </p>
                            </div>
                        )}
                    </section>

                    <aside className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/40 xl:sticky xl:top-5">
                        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
                            <div className="flex items-center gap-3">
                                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
                                    <Icon name="ticket" className="h-[18px] w-[18px]" />
                                </span>
                                <div>
                                    <h2 className="text-sm font-bold text-slate-900">
                                        Ticket de venta
                                    </h2>
                                    <p className="mt-0.5 text-[11px] text-slate-500">
                                        Venta nueva
                                    </p>
                                </div>
                            </div>
                            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-600">
                                {cartItems.reduce(
                                    (count, item) => count + item.quantity,
                                    0,
                                )}{' '}
                                und.
                            </span>
                        </div>

                        <div className="max-h-[340px] min-h-[180px] overflow-y-auto px-5">
                            {cartItems.length === 0 ? (
                                <div className="flex min-h-[180px] flex-col items-center justify-center text-center">
                                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-50 text-slate-300">
                                        <Icon name="ticket" className="h-6 w-6" />
                                    </span>
                                    <p className="mt-3 text-xs font-semibold text-slate-600">
                                        Tu ticket está vacío
                                    </p>
                                    <p className="mt-1 max-w-[210px] text-[11px] leading-relaxed text-slate-400">
                                        Agrega productos desde el catálogo para comenzar.
                                    </p>
                                </div>
                            ) : (
                                <ul className="divide-y divide-slate-100">
                                    {cartItems.map(({ product, quantity }) => (
                                        <li
                                            key={product.id}
                                            className="flex gap-3 py-4"
                                        >
                                            <span
                                                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl ${categoryStyles[product.category] || 'bg-slate-50'}`}
                                                aria-hidden="true"
                                            >
                                                {product.icon}
                                            </span>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div className="min-w-0">
                                                        <p className="truncate text-xs font-semibold text-slate-800">
                                                            {product.name}
                                                        </p>
                                                        <p className="mt-1 text-[10px] text-slate-400">
                                                            {currency(product.price)}{' '}
                                                            c/u ·{' '}
                                                            {product.taxable
                                                                ? 'IVA 19%'
                                                                : 'Exento'}
                                                        </p>
                                                    </div>
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            removeFromCart(product.id)
                                                        }
                                                        aria-label={`Eliminar ${product.name}`}
                                                        className="rounded-md p-1 text-slate-300 transition hover:bg-rose-50 hover:text-rose-600"
                                                    >
                                                        <Icon
                                                            name="trash"
                                                            className="h-4 w-4"
                                                        />
                                                    </button>
                                                </div>
                                                <div className="mt-2 flex items-center justify-between">
                                                    <div className="flex items-center gap-2 rounded-lg border border-slate-200 p-0.5">
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                changeQuantity(
                                                                    product.id,
                                                                    -1,
                                                                )
                                                            }
                                                            aria-label={`Disminuir cantidad de ${product.name}`}
                                                            className="flex h-6 w-6 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
                                                        >
                                                            <Icon
                                                                name="minus"
                                                                className="h-3 w-3"
                                                            />
                                                        </button>
                                                        <span className="min-w-5 text-center text-[11px] font-bold text-slate-700">
                                                            {quantity}
                                                        </span>
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                changeQuantity(
                                                                    product.id,
                                                                    1,
                                                                )
                                                            }
                                                            aria-label={`Aumentar cantidad de ${product.name}`}
                                                            className="flex h-6 w-6 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100"
                                                        >
                                                            <Icon
                                                                name="plus"
                                                                className="h-3 w-3"
                                                            />
                                                        </button>
                                                    </div>
                                                    <span className="text-xs font-bold text-slate-800">
                                                        {currency(
                                                            product.price * quantity,
                                                        )}
                                                    </span>
                                                </div>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>

                        <div className="border-t border-slate-100 bg-slate-50/50 px-5 py-4">
                            <div className="space-y-2">
                                <div className="flex justify-between text-xs text-slate-500">
                                    <span>Subtotal</span>
                                    <span className="font-medium text-slate-700">
                                        {currency(subtotal)}
                                    </span>
                                </div>
                                <div className="flex justify-between text-xs text-slate-500">
                                    <span>IVA (19% sobre gravados)</span>
                                    <span className="font-medium text-slate-700">
                                        {currency(tax)}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-3">
                                    <span className="text-sm font-bold text-slate-800">
                                        Total a pagar
                                    </span>
                                    <span className="text-xl font-extrabold tracking-tight text-slate-900">
                                        {currency(total)}
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4">
                                <label
                                    htmlFor="payment-method"
                                    className="mb-1.5 block text-[11px] font-semibold text-slate-600"
                                >
                                    Método de pago
                                </label>
                                <select
                                    id="payment-method"
                                    value={paymentMethod}
                                    onChange={(event) =>
                                        setPaymentMethod(event.target.value)
                                    }
                                    className="h-10 w-full rounded-xl border-slate-200 bg-white text-xs font-medium text-slate-700 focus:border-emerald-500 focus:ring-emerald-500/20"
                                >
                                    <option value="Efectivo">Efectivo</option>
                                    <option value="Tarjeta">
                                        Datáfono / Tarjeta
                                    </option>
                                    <option value="Transferencia">
                                        Nequi / Transferencia
                                    </option>
                                </select>
                            </div>

                            <div className="mt-3">
                                <label
                                    htmlFor="cash-received"
                                    className="mb-1.5 block text-[11px] font-semibold text-slate-600"
                                >
                                    Efectivo recibido
                                </label>
                                <div className="relative">
                                    <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400">
                                        $
                                    </span>
                                    <input
                                        id="cash-received"
                                        type="number"
                                        min="0"
                                        step="100"
                                        value={receivedAmount}
                                        onChange={(event) =>
                                            setReceivedAmount(event.target.value)
                                        }
                                        disabled={paymentMethod !== 'Efectivo'}
                                        placeholder={
                                            paymentMethod === 'Efectivo'
                                                ? '0'
                                                : 'No aplica para este método'
                                        }
                                        className="h-10 w-full rounded-xl border-slate-200 bg-white pl-7 pr-3 text-xs font-semibold text-slate-800 placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-500 focus:ring-emerald-500/20 disabled:bg-slate-100 disabled:text-slate-400"
                                    />
                                </div>
                                <div className="mt-2 flex items-center justify-between text-[11px]">
                                    <span className="text-slate-500">
                                        {paymentMethod === 'Efectivo'
                                            ? 'Devuelta'
                                            : 'Cambio'}
                                    </span>
                                    <span
                                        className={`font-bold ${paymentMethod === 'Efectivo' && received < total && total > 0 ? 'text-amber-700' : 'text-emerald-700'}`}
                                    >
                                        {paymentMethod === 'Efectivo' &&
                                        received < total &&
                                        total > 0
                                            ? `Faltan ${currency(total - received)}`
                                            : currency(
                                                  paymentMethod === 'Efectivo'
                                                      ? change
                                                      : 0,
                                              )}
                                    </span>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={chargeSale}
                                disabled={!canCharge}
                                className="mt-4 flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 text-xs font-bold text-white shadow-sm shadow-emerald-200 transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none"
                            >
                                <Icon name="check" className="h-4 w-4" />
                                Cobrar y generar ticket
                            </button>
                            <p className="mt-2 text-center text-[10px] text-slate-400">
                                Los valores son de demostración y no se guardan.
                            </p>
                        </div>
                    </aside>
                </div>
            </div>
            <ReceiptModal ticket={ticket} onClose={() => setTicket(null)} />
        </PosLayout>
    );
}
