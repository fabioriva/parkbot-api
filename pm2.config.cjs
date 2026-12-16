module.exports = {
  apps: [
    {
      name: 'api-8888',
      script: './aps/us/8888/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null' // send logs to /dev/null
    },
    {
      name: 'api-aa',
      script: './aps/in/aa/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-agami',
      script: './aps/in/agami/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-alumim',
      script: './aps/il/alumim/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-aminadav-16',
      script: './aps/il/aminadav16/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-aminadav-1820',
      script: './aps/il/aminadav1820/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-amore-edge',
      script: './aps/in/amore/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-bmc',
      script: './aps/in/bmc/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-boi',
      script: './aps/in/boi/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-bugrashov',
      script: './aps/il/bugrashov/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-chandan',
      script: './aps/in/chandan/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-chiattone',
      script: './aps/ch/chiattone/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-daman-n',
      script: './aps/ae/daman-n/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-daman-s',
      script: './aps/ae/daman-s/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-donini',
      script: './aps/ch/donini/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-ehad',
      script: './aps/il/ehad/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-gazit',
      script: './aps/il/gazit/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-herzel',
      script: './aps/il/herzel/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-hotel-dante',
      script: './aps/ch/hdante/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-ironbank',
      script: './aps/nz/ironbank/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-kaveri-gold',
      script: './aps/in/kg/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-kg-marg',
      script: './aps/in/kgmarg/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-krishna-kunj',
      script: './aps/in/krishna/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-knl',
      script: './aps/in/kn/left/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-knr',
      script: './aps/in/kn/right/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-matalon',
      script: './aps/il/matalon/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-menlo-a',
      script: './aps/us/menloa/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-menlo-b',
      script: './aps/us/menlob/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-mesacon-jewel',
      script: './aps/in/mesacon/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-muse',
      script: './aps/us/muse/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-nhidcl',
      script: './aps/in/nhidcl/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-parshvnath',
      script: './aps/in/parshvnath/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-ruth',
      script: './aps/il/ruth/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-saint-moritz',
      script: './aps/ch/smoritz/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-sdmc',
      script: './aps/in/sdmc/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-spire',
      script: './aps/us/spire/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-teenmurty',
      script: './aps/in/teenmurty/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-trumpeldor',
      script: './aps/il/trumpeldor/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-vaibhab-lakshmi',
      script: './aps/in/vl/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-wblvd',
      script: './aps/il/wblvd/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    },
    {
      name: 'api-wolfson',
      script: './aps/il/wolfson/index.js',
      cwd: './',
      max_memory_restart: '256M',
      node_args: '-r dotenv/config',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      out_file: '/dev/null'
    }
  ]
}
