/* Versione pubblicata dell'App Staff: Vercel conosce il commit da cui è stata costruita. */
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.status(200).json({
    sha: String(process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7),
    msg: String(process.env.VERCEL_GIT_COMMIT_MESSAGE || '').split('\n')[0].slice(0, 120),
    env: process.env.VERCEL_ENV || 'locale',
  });
};
