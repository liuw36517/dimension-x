import './ui/styles.css';import {createUI} from './ui/screens.js';import {Game} from './engine/game.js';
createUI();
try{const game=new Game();window.dimensionX=game;}catch(error){console.error(error);document.querySelector('#main-menu .lead').textContent=`游戏初始化失败：${error.message}。请尝试更新浏览器并开启 WebGL。`;}
