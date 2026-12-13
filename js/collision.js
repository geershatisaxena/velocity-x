const CollisionSystem={
test(p,o){const dz=o.z-p.z,dx=o.x-p.x;return{dz,dx,hit:Math.abs(dz)<235&&Math.abs(dx)<215}},
passed(o,dz,dx){const r=o.pdz!==undefined&&(o.pdz>0)!==(dz>0)&&Math.abs(dx)>=215;o.pdz=dz;return r?Math.abs(dx):0}};
