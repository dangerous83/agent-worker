import { withEve } from 'eve/next';
export default withEve({poweredByHeader:false,async rewrites(){return [{source:'/favicon.ico',destination:'/favicon.svg'}];}});
