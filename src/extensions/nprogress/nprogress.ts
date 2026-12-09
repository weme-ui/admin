import NProgress from 'nprogress'
import './nprogress.css'

NProgress.configure({
  easing: 'ease',
  speed: 250,
  trickleSpeed: 100,
  minimum: 0.3,
  trickle: true,
})

export default NProgress
