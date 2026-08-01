module.exports = (sequelize, Sequelize) => {
    const Producto = sequelize.define("producto", {
        nombre: {
            type: Sequelize.STRING,
            allowNull: false
        },
        descripcion: {
            type: Sequelize.STRING
        },
        precio: {
            type: Sequelize.DECIMAL(10, 2),
            defaultValue: 0
        },
        stock: {
            type: Sequelize.INTEGER,
            defaultValue: 0
        },
        proveedorId: {
            type: Sequelize.INTEGER
        },
        status: {
            type: Sequelize.BOOLEAN,
            defaultValue: true
        }
    });
    return Producto;
};
