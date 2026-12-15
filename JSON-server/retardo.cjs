module.exports = (req, res, next) => {
    const retardo = 1000 + Math.floor(Math.random() * 2001);
    setTimeout(next, retardo);
};