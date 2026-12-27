/** @type {import('next').NextConfig} */
module.exports = {
  async redirects() {
    // The photo gallery moved to Side Stuff; keep old links working.
    return [{ source: "/fun", destination: "/side-stuff", permanent: false }];
  },
};
