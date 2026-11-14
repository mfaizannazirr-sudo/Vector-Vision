export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: {
    colors: { ink:'#080B12', panel:'#101522', card:'#141B29', line:'#232C3F', brand:'#287BFF', cyan:'#00D4FF', violet:'#8157FF', mute:'#A5ADBD' },
    fontFamily: { display:['Sora','sans-serif'], body:['Inter','sans-serif'] },
    keyframes: { drift:{ '0%,100%':{backgroundPosition:'0% 50%'}, '50%':{backgroundPosition:'100% 50%'} } },
    animation: { drift:'drift 12s ease-in-out infinite' }
  } },
  plugins: []
}
