import './table.css'

function Table() {
    const datos = [
        {name: "Producto A", price: 100},
        {name: "Producto B", price: 200},
        {name: "Producto C", price: 300},
        {name: "Producto D", price: 400},
        {name: "Producto E", price: 500},
    ];
    let sumaProductos = 0;
    datos.forEach((dato, index) => {
        sumaProductos += dato.price;
    });

    return (
        <div className="center">
            <table>
                <thead>
                    <tr>
                        <th>Nombre</th>
                        <th>Precio</th>
                    </tr>
                </thead>
                <tbody>
                    {datos.map((dato, index) => {
                        return <tr>
                            <td>{dato.name}</td>
                            <td>{dato.price}</td>
                        </tr>
                    })}
                </tbody>
                <tfoot>
                    <tr>
                        <td>Total: </td>
                        <td>{sumaProductos}</td>
                    </tr>
                </tfoot>
            </table>
        </div>
    );
}

export default Table;