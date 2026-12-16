const authorization = (...authroles) => {
  return (req, res, next) => {
    if (!authroles.includes(req.role)) return res.status(401).json({ message: "your notallowed to access" })
    next()
  }

}

module.exports = authorization