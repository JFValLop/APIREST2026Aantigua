module.exports = (sequelize, Sequelize) => {
    const Proveedor = sequelize.define("proveedor", {
        nombre: {
            type: Sequelize.STRING,
            allowNull: false
        },
        nit: {
            type: Sequelize.STRING
        },
        direccion: {
            type: Sequelize.STRING
        },
        correo: {
            type: Sequelize.STRING
        },
        telefono: {
            type: Sequelize.STRING
        },
        ingreso: {
            type: Sequelize.DATE
        },
        status: {
            type: Sequelize.BOOLEAN,
            defaultValue: true
        }
    });
    return Proveedor;
};
