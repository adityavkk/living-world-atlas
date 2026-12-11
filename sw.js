// Living World Atlas — Build-Hashed Offline-Ready Service Worker
const CACHE_PREFIX = 'lwa-';
const CACHE_NAME = 'lwa-cache-b0cbcb5a';

const PRECACHE_URLS = [
  './',
  './index.html',
  './atlas.bundle.js',
  './atlas.css',
  './voyage.html',
  './voyage.bundle.js',
  './voyage.css',
  './manifest.json',
  './icon-180.png',
  './icon-192.png',
  './icon-512.png',
  './icon-192-maskable.png',
  './icon-512-maskable.png',
  './icon-192.svg',
  './icon-512.svg',
  './data/countries.json',
  './data/world-geo.json',
  './data/flags.json',
  './data/admin1-index.json',
  './assets/textures/earth_day.jpg',
  './assets/textures/earth_day_8k.jpg',
  './assets/textures/earth_night.jpg',
  './assets/textures/earth_normal.jpg',
  './assets/textures/earth_specular.jpg',
  './assets/textures/earth_clouds.jpg'
];

// Stamped at build time with all bundled voices, Admin-1 borders, photos, music tracks & manifests
const PRECACHE_MEDIA_URLS = [
  "./data/audio-music.json",
  "./data/audio-greetings.json",
  "./assets/audio/greetings/kokoro_ag.m4a",
  "./assets/audio/greetings/kokoro_ao.m4a",
  "./assets/audio/greetings/kokoro_bb.m4a",
  "./assets/audio/greetings/kokoro_bf.m4a",
  "./assets/audio/greetings/kokoro_bi.m4a",
  "./assets/audio/greetings/kokoro_bj.m4a",
  "./assets/audio/greetings/kokoro_bo.m4a",
  "./assets/audio/greetings/kokoro_bt.m4a",
  "./assets/audio/greetings/kokoro_bw.m4a",
  "./assets/audio/greetings/kokoro_bz.m4a",
  "./assets/audio/greetings/kokoro_cf.m4a",
  "./assets/audio/greetings/kokoro_ci.m4a",
  "./assets/audio/greetings/kokoro_cm.m4a",
  "./assets/audio/greetings/kokoro_cr.m4a",
  "./assets/audio/greetings/kokoro_cv.m4a",
  "./assets/audio/greetings/kokoro_dm.m4a",
  "./assets/audio/greetings/kokoro_er.m4a",
  "./assets/audio/greetings/kokoro_et.m4a",
  "./assets/audio/greetings/kokoro_fj.m4a",
  "./assets/audio/greetings/kokoro_fm.m4a",
  "./assets/audio/greetings/kokoro_ga.m4a",
  "./assets/audio/greetings/kokoro_ge.m4a",
  "./assets/audio/greetings/kokoro_gh.m4a",
  "./assets/audio/greetings/kokoro_gm.m4a",
  "./assets/audio/greetings/kokoro_gn.m4a",
  "./assets/audio/greetings/kokoro_gq.m4a",
  "./assets/audio/greetings/kokoro_gw.m4a",
  "./assets/audio/greetings/kokoro_hr.m4a",
  "./assets/audio/greetings/kokoro_ht.m4a",
  "./assets/audio/greetings/kokoro_ie.m4a",
  "./assets/audio/greetings/kokoro_is.m4a",
  "./assets/audio/greetings/kokoro_jm.m4a",
  "./assets/audio/greetings/kokoro_kg.m4a",
  "./assets/audio/greetings/kokoro_kh.m4a",
  "./assets/audio/greetings/kokoro_ki.m4a",
  "./assets/audio/greetings/kokoro_kz.m4a",
  "./assets/audio/greetings/kokoro_lc.m4a",
  "./assets/audio/greetings/kokoro_lk.m4a",
  "./assets/audio/greetings/kokoro_lr.m4a",
  "./assets/audio/greetings/kokoro_ls.m4a",
  "./assets/audio/greetings/kokoro_lt.m4a",
  "./assets/audio/greetings/kokoro_mh.m4a",
  "./assets/audio/greetings/kokoro_mk.m4a",
  "./assets/audio/greetings/kokoro_ml.m4a",
  "./assets/audio/greetings/kokoro_mn.m4a",
  "./assets/audio/greetings/kokoro_mt.m4a",
  "./assets/audio/greetings/kokoro_mu.m4a",
  "./assets/audio/greetings/kokoro_mv.m4a",
  "./assets/audio/greetings/kokoro_mw.m4a",
  "./assets/audio/greetings/kokoro_mz.m4a",
  "./assets/audio/greetings/kokoro_na.m4a",
  "./assets/audio/greetings/kokoro_np.m4a",
  "./assets/audio/greetings/kokoro_nr.m4a",
  "./assets/audio/greetings/kokoro_pg.m4a",
  "./assets/audio/greetings/kokoro_pw.m4a",
  "./assets/audio/greetings/kokoro_py.m4a",
  "./assets/audio/greetings/kokoro_sb.m4a",
  "./assets/audio/greetings/kokoro_sc.m4a",
  "./assets/audio/greetings/kokoro_si.m4a",
  "./assets/audio/greetings/kokoro_sl.m4a",
  "./assets/audio/greetings/kokoro_sn.m4a",
  "./assets/audio/greetings/kokoro_ss.m4a",
  "./assets/audio/greetings/kokoro_st.m4a",
  "./assets/audio/greetings/kokoro_sz.m4a",
  "./assets/audio/greetings/kokoro_tg.m4a",
  "./assets/audio/greetings/kokoro_th.m4a",
  "./assets/audio/greetings/kokoro_tj.m4a",
  "./assets/audio/greetings/kokoro_tl.m4a",
  "./assets/audio/greetings/kokoro_tm.m4a",
  "./assets/audio/greetings/kokoro_to.m4a",
  "./assets/audio/greetings/kokoro_tv.m4a",
  "./assets/audio/greetings/kokoro_ug.m4a",
  "./assets/audio/greetings/kokoro_uz.m4a",
  "./assets/audio/greetings/kokoro_vu.m4a",
  "./assets/audio/greetings/kokoro_ws.m4a",
  "./assets/audio/greetings/kokoro_za.m4a",
  "./assets/audio/greetings/kokoro_zm.m4a",
  "./assets/audio/greetings/kokoro_zw.m4a",
  "./assets/audio/greetings/ll_ar_ahlan.m4a",
  "./assets/audio/greetings/ll_ar_marhaba.m4a",
  "./assets/audio/greetings/ll_ar_salam.m4a",
  "./assets/audio/greetings/ll_az.m4a",
  "./assets/audio/greetings/ll_be.m4a",
  "./assets/audio/greetings/ll_bg.m4a",
  "./assets/audio/greetings/ll_bn.m4a",
  "./assets/audio/greetings/ll_ca.m4a",
  "./assets/audio/greetings/ll_cs.m4a",
  "./assets/audio/greetings/ll_da.m4a",
  "./assets/audio/greetings/ll_de.m4a",
  "./assets/audio/greetings/ll_de_at.m4a",
  "./assets/audio/greetings/ll_de_ch.m4a",
  "./assets/audio/greetings/ll_el.m4a",
  "./assets/audio/greetings/ll_en_au.m4a",
  "./assets/audio/greetings/ll_en_gb.m4a",
  "./assets/audio/greetings/ll_en_nz.m4a",
  "./assets/audio/greetings/ll_en_us.m4a",
  "./assets/audio/greetings/ll_es.m4a",
  "./assets/audio/greetings/ll_et.m4a",
  "./assets/audio/greetings/ll_fa.m4a",
  "./assets/audio/greetings/ll_fi.m4a",
  "./assets/audio/greetings/ll_fr.m4a",
  "./assets/audio/greetings/ll_ha.m4a",
  "./assets/audio/greetings/ll_he.m4a",
  "./assets/audio/greetings/ll_hi.m4a",
  "./assets/audio/greetings/ll_hu.m4a",
  "./assets/audio/greetings/ll_hy.m4a",
  "./assets/audio/greetings/ll_id.m4a",
  "./assets/audio/greetings/ll_ig.m4a",
  "./assets/audio/greetings/ll_it.m4a",
  "./assets/audio/greetings/ll_it_salve.m4a",
  "./assets/audio/greetings/ll_ja.m4a",
  "./assets/audio/greetings/ll_ko.m4a",
  "./assets/audio/greetings/ll_lb.m4a",
  "./assets/audio/greetings/ll_ln.m4a",
  "./assets/audio/greetings/ll_lo.m4a",
  "./assets/audio/greetings/ll_lv.m4a",
  "./assets/audio/greetings/ll_mg.m4a",
  "./assets/audio/greetings/ll_ms.m4a",
  "./assets/audio/greetings/ll_my.m4a",
  "./assets/audio/greetings/ll_nl.m4a",
  "./assets/audio/greetings/ll_nl_welkom.m4a",
  "./assets/audio/greetings/ll_no.m4a",
  "./assets/audio/greetings/ll_pl.m4a",
  "./assets/audio/greetings/ll_pt.m4a",
  "./assets/audio/greetings/ll_ro.m4a",
  "./assets/audio/greetings/ll_ru.m4a",
  "./assets/audio/greetings/ll_rw.m4a",
  "./assets/audio/greetings/ll_sk.m4a",
  "./assets/audio/greetings/ll_so.m4a",
  "./assets/audio/greetings/ll_sq.m4a",
  "./assets/audio/greetings/ll_sr.m4a",
  "./assets/audio/greetings/ll_sv.m4a",
  "./assets/audio/greetings/ll_sw_habari.m4a",
  "./assets/audio/greetings/ll_sw_jambo.m4a",
  "./assets/audio/greetings/ll_sw_karibu.m4a",
  "./assets/audio/greetings/ll_tl.m4a",
  "./assets/audio/greetings/ll_tr.m4a",
  "./assets/audio/greetings/ll_uk.m4a",
  "./assets/audio/greetings/ll_ur.m4a",
  "./assets/audio/greetings/ll_vi.m4a",
  "./assets/audio/greetings/ll_zh.m4a",
  "./assets/audio/greetings/manifest.json",
  "./data/admin1/AD.json",
  "./data/admin1/AE.json",
  "./data/admin1/AF.json",
  "./data/admin1/AG.json",
  "./data/admin1/AL.json",
  "./data/admin1/AM.json",
  "./data/admin1/AO.json",
  "./data/admin1/AR.json",
  "./data/admin1/AT.json",
  "./data/admin1/AU.json",
  "./data/admin1/AZ.json",
  "./data/admin1/BA.json",
  "./data/admin1/BB.json",
  "./data/admin1/BD.json",
  "./data/admin1/BE.json",
  "./data/admin1/BF.json",
  "./data/admin1/BG.json",
  "./data/admin1/BH.json",
  "./data/admin1/BI.json",
  "./data/admin1/BJ.json",
  "./data/admin1/BN.json",
  "./data/admin1/BO.json",
  "./data/admin1/BR.json",
  "./data/admin1/BS.json",
  "./data/admin1/BT.json",
  "./data/admin1/BW.json",
  "./data/admin1/BY.json",
  "./data/admin1/BZ.json",
  "./data/admin1/CA.json",
  "./data/admin1/CD.json",
  "./data/admin1/CF.json",
  "./data/admin1/CG.json",
  "./data/admin1/CH.json",
  "./data/admin1/CI.json",
  "./data/admin1/CL.json",
  "./data/admin1/CM.json",
  "./data/admin1/CN.json",
  "./data/admin1/CO.json",
  "./data/admin1/CR.json",
  "./data/admin1/CU.json",
  "./data/admin1/CV.json",
  "./data/admin1/CY.json",
  "./data/admin1/CZ.json",
  "./data/admin1/DE.json",
  "./data/admin1/DJ.json",
  "./data/admin1/DK.json",
  "./data/admin1/DM.json",
  "./data/admin1/DO.json",
  "./data/admin1/DZ.json",
  "./data/admin1/EC.json",
  "./data/admin1/EE.json",
  "./data/admin1/EG.json",
  "./data/admin1/ER.json",
  "./data/admin1/ES.json",
  "./data/admin1/ET.json",
  "./data/admin1/FI.json",
  "./data/admin1/FJ.json",
  "./data/admin1/FM.json",
  "./data/admin1/FR.json",
  "./data/admin1/GA.json",
  "./data/admin1/GB.json",
  "./data/admin1/GD.json",
  "./data/admin1/GE.json",
  "./data/admin1/GH.json",
  "./data/admin1/GM.json",
  "./data/admin1/GN.json",
  "./data/admin1/GQ.json",
  "./data/admin1/GR.json",
  "./data/admin1/GT.json",
  "./data/admin1/GW.json",
  "./data/admin1/GY.json",
  "./data/admin1/HN.json",
  "./data/admin1/HR.json",
  "./data/admin1/HT.json",
  "./data/admin1/HU.json",
  "./data/admin1/ID.json",
  "./data/admin1/IE.json",
  "./data/admin1/IL.json",
  "./data/admin1/IN.json",
  "./data/admin1/IQ.json",
  "./data/admin1/IR.json",
  "./data/admin1/IS.json",
  "./data/admin1/IT.json",
  "./data/admin1/JM.json",
  "./data/admin1/JO.json",
  "./data/admin1/JP.json",
  "./data/admin1/KE.json",
  "./data/admin1/KG.json",
  "./data/admin1/KH.json",
  "./data/admin1/KI.json",
  "./data/admin1/KM.json",
  "./data/admin1/KN.json",
  "./data/admin1/KP.json",
  "./data/admin1/KR.json",
  "./data/admin1/KW.json",
  "./data/admin1/KZ.json",
  "./data/admin1/LA.json",
  "./data/admin1/LB.json",
  "./data/admin1/LC.json",
  "./data/admin1/LI.json",
  "./data/admin1/LK.json",
  "./data/admin1/LR.json",
  "./data/admin1/LS.json",
  "./data/admin1/LT.json",
  "./data/admin1/LU.json",
  "./data/admin1/LV.json",
  "./data/admin1/LY.json",
  "./data/admin1/MA.json",
  "./data/admin1/MC.json",
  "./data/admin1/MD.json",
  "./data/admin1/ME.json",
  "./data/admin1/MG.json",
  "./data/admin1/MH.json",
  "./data/admin1/MK.json",
  "./data/admin1/ML.json",
  "./data/admin1/MM.json",
  "./data/admin1/MN.json",
  "./data/admin1/MR.json",
  "./data/admin1/MT.json",
  "./data/admin1/MU.json",
  "./data/admin1/MV.json",
  "./data/admin1/MW.json",
  "./data/admin1/MX.json",
  "./data/admin1/MY.json",
  "./data/admin1/MZ.json",
  "./data/admin1/NA.json",
  "./data/admin1/NE.json",
  "./data/admin1/NG.json",
  "./data/admin1/NI.json",
  "./data/admin1/NL.json",
  "./data/admin1/NO.json",
  "./data/admin1/NP.json",
  "./data/admin1/NR.json",
  "./data/admin1/NZ.json",
  "./data/admin1/OM.json",
  "./data/admin1/PA.json",
  "./data/admin1/PE.json",
  "./data/admin1/PG.json",
  "./data/admin1/PH.json",
  "./data/admin1/PK.json",
  "./data/admin1/PL.json",
  "./data/admin1/PS.json",
  "./data/admin1/PT.json",
  "./data/admin1/PW.json",
  "./data/admin1/PY.json",
  "./data/admin1/QA.json",
  "./data/admin1/RO.json",
  "./data/admin1/RS.json",
  "./data/admin1/RU.json",
  "./data/admin1/RW.json",
  "./data/admin1/SA.json",
  "./data/admin1/SB.json",
  "./data/admin1/SC.json",
  "./data/admin1/SD.json",
  "./data/admin1/SE.json",
  "./data/admin1/SG.json",
  "./data/admin1/SI.json",
  "./data/admin1/SK.json",
  "./data/admin1/SL.json",
  "./data/admin1/SM.json",
  "./data/admin1/SN.json",
  "./data/admin1/SO.json",
  "./data/admin1/SR.json",
  "./data/admin1/SS.json",
  "./data/admin1/ST.json",
  "./data/admin1/SV.json",
  "./data/admin1/SY.json",
  "./data/admin1/SZ.json",
  "./data/admin1/TD.json",
  "./data/admin1/TG.json",
  "./data/admin1/TH.json",
  "./data/admin1/TJ.json",
  "./data/admin1/TL.json",
  "./data/admin1/TM.json",
  "./data/admin1/TN.json",
  "./data/admin1/TO.json",
  "./data/admin1/TR.json",
  "./data/admin1/TT.json",
  "./data/admin1/TV.json",
  "./data/admin1/TW.json",
  "./data/admin1/TZ.json",
  "./data/admin1/UA.json",
  "./data/admin1/UG.json",
  "./data/admin1/US.json",
  "./data/admin1/UY.json",
  "./data/admin1/UZ.json",
  "./data/admin1/VA.json",
  "./data/admin1/VC.json",
  "./data/admin1/VE.json",
  "./data/admin1/VN.json",
  "./data/admin1/VU.json",
  "./data/admin1/WS.json",
  "./data/admin1/XK.json",
  "./data/admin1/YE.json",
  "./data/admin1/ZA.json",
  "./data/admin1/ZM.json",
  "./data/admin1/ZW.json",
  "./assets/photos/ad.jpg",
  "./assets/photos/ae.jpg",
  "./assets/photos/af.jpg",
  "./assets/photos/ag.jpg",
  "./assets/photos/al.jpg",
  "./assets/photos/am.jpg",
  "./assets/photos/ao.jpg",
  "./assets/photos/ar.jpg",
  "./assets/photos/at.jpg",
  "./assets/photos/au.jpg",
  "./assets/photos/az.jpg",
  "./assets/photos/ba.jpg",
  "./assets/photos/bb.jpg",
  "./assets/photos/bd.jpg",
  "./assets/photos/be.jpg",
  "./assets/photos/bf.jpg",
  "./assets/photos/bg.jpg",
  "./assets/photos/bh.jpg",
  "./assets/photos/bi.jpg",
  "./assets/photos/biome_alpine.jpg",
  "./assets/photos/biome_arctic.jpg",
  "./assets/photos/biome_boreal.jpg",
  "./assets/photos/biome_desert.jpg",
  "./assets/photos/biome_island.jpg",
  "./assets/photos/biome_mediterranean.jpg",
  "./assets/photos/biome_savanna.jpg",
  "./assets/photos/biome_steppe.jpg",
  "./assets/photos/biome_temperate.jpg",
  "./assets/photos/biome_tropical.jpg",
  "./assets/photos/bj.jpg",
  "./assets/photos/bn.jpg",
  "./assets/photos/bo.jpg",
  "./assets/photos/br.jpg",
  "./assets/photos/bs.jpg",
  "./assets/photos/bt.jpg",
  "./assets/photos/bw.jpg",
  "./assets/photos/by.jpg",
  "./assets/photos/bz.jpg",
  "./assets/photos/ca.jpg",
  "./assets/photos/cd.jpg",
  "./assets/photos/cf.jpg",
  "./assets/photos/cg.jpg",
  "./assets/photos/ch.jpg",
  "./assets/photos/ci.jpg",
  "./assets/photos/cl.jpg",
  "./assets/photos/cm.jpg",
  "./assets/photos/cn.jpg",
  "./assets/photos/co.jpg",
  "./assets/photos/cr.jpg",
  "./assets/photos/cu.jpg",
  "./assets/photos/cv.jpg",
  "./assets/photos/cy.jpg",
  "./assets/photos/cz.jpg",
  "./assets/photos/de.jpg",
  "./assets/photos/dj.jpg",
  "./assets/photos/dk.jpg",
  "./assets/photos/dm.jpg",
  "./assets/photos/do.jpg",
  "./assets/photos/dz.jpg",
  "./assets/photos/ec.jpg",
  "./assets/photos/ee.jpg",
  "./assets/photos/eg.jpg",
  "./assets/photos/er.jpg",
  "./assets/photos/es.jpg",
  "./assets/photos/et.jpg",
  "./assets/photos/fi.jpg",
  "./assets/photos/fj.jpg",
  "./assets/photos/fm.jpg",
  "./assets/photos/fr.jpg",
  "./assets/photos/ga.jpg",
  "./assets/photos/gb.jpg",
  "./assets/photos/gd.jpg",
  "./assets/photos/ge.jpg",
  "./assets/photos/gh.jpg",
  "./assets/photos/gm.jpg",
  "./assets/photos/gn.jpg",
  "./assets/photos/gq.jpg",
  "./assets/photos/gr.jpg",
  "./assets/photos/gt.jpg",
  "./assets/photos/gw.jpg",
  "./assets/photos/gy.jpg",
  "./assets/photos/hn.jpg",
  "./assets/photos/hr.jpg",
  "./assets/photos/ht.jpg",
  "./assets/photos/hu.jpg",
  "./assets/photos/id.jpg",
  "./assets/photos/ie.jpg",
  "./assets/photos/il.jpg",
  "./assets/photos/in.jpg",
  "./assets/photos/iq.jpg",
  "./assets/photos/ir.jpg",
  "./assets/photos/is.jpg",
  "./assets/photos/it.jpg",
  "./assets/photos/jm.jpg",
  "./assets/photos/jo.jpg",
  "./assets/photos/jp.jpg",
  "./assets/photos/ke.jpg",
  "./assets/photos/kg.jpg",
  "./assets/photos/kh.jpg",
  "./assets/photos/ki.jpg",
  "./assets/photos/km.jpg",
  "./assets/photos/kn.jpg",
  "./assets/photos/kp.jpg",
  "./assets/photos/kr.jpg",
  "./assets/photos/kw.jpg",
  "./assets/photos/kz.jpg",
  "./assets/photos/la.jpg",
  "./assets/photos/lb.jpg",
  "./assets/photos/lc.jpg",
  "./assets/photos/li.jpg",
  "./assets/photos/lk.jpg",
  "./assets/photos/lr.jpg",
  "./assets/photos/ls.jpg",
  "./assets/photos/lt.jpg",
  "./assets/photos/lu.jpg",
  "./assets/photos/lv.jpg",
  "./assets/photos/ly.jpg",
  "./assets/photos/ma.jpg",
  "./assets/photos/mc.jpg",
  "./assets/photos/md.jpg",
  "./assets/photos/me.jpg",
  "./assets/photos/mg.jpg",
  "./assets/photos/mh.jpg",
  "./assets/photos/mk.jpg",
  "./assets/photos/ml.jpg",
  "./assets/photos/mm.jpg",
  "./assets/photos/mn.jpg",
  "./assets/photos/mr.jpg",
  "./assets/photos/mt.jpg",
  "./assets/photos/mu.jpg",
  "./assets/photos/mv.jpg",
  "./assets/photos/mw.jpg",
  "./assets/photos/mx.jpg",
  "./assets/photos/my.jpg",
  "./assets/photos/mz.jpg",
  "./assets/photos/na.jpg",
  "./assets/photos/ne.jpg",
  "./assets/photos/ng.jpg",
  "./assets/photos/ni.jpg",
  "./assets/photos/nl.jpg",
  "./assets/photos/no.jpg",
  "./assets/photos/np.jpg",
  "./assets/photos/nr.jpg",
  "./assets/photos/nz.jpg",
  "./assets/photos/om.jpg",
  "./assets/photos/pa.jpg",
  "./assets/photos/pe.jpg",
  "./assets/photos/pg.jpg",
  "./assets/photos/ph.jpg",
  "./assets/photos/pk.jpg",
  "./assets/photos/pl.jpg",
  "./assets/photos/ps.jpg",
  "./assets/photos/pt.jpg",
  "./assets/photos/pw.jpg",
  "./assets/photos/py.jpg",
  "./assets/photos/qa.jpg",
  "./assets/photos/ro.jpg",
  "./assets/photos/rs.jpg",
  "./assets/photos/ru.jpg",
  "./assets/photos/rw.jpg",
  "./assets/photos/sa.jpg",
  "./assets/photos/sb.jpg",
  "./assets/photos/sc.jpg",
  "./assets/photos/sd.jpg",
  "./assets/photos/se.jpg",
  "./assets/photos/sg.jpg",
  "./assets/photos/si.jpg",
  "./assets/photos/sk.jpg",
  "./assets/photos/sl.jpg",
  "./assets/photos/sm.jpg",
  "./assets/photos/sn.jpg",
  "./assets/photos/so.jpg",
  "./assets/photos/sr.jpg",
  "./assets/photos/ss.jpg",
  "./assets/photos/st.jpg",
  "./assets/photos/sv.jpg",
  "./assets/photos/sy.jpg",
  "./assets/photos/sz.jpg",
  "./assets/photos/td.jpg",
  "./assets/photos/tg.jpg",
  "./assets/photos/th.jpg",
  "./assets/photos/tj.jpg",
  "./assets/photos/tl.jpg",
  "./assets/photos/tm.jpg",
  "./assets/photos/tn.jpg",
  "./assets/photos/to.jpg",
  "./assets/photos/tr.jpg",
  "./assets/photos/tt.jpg",
  "./assets/photos/tv.jpg",
  "./assets/photos/tw.jpg",
  "./assets/photos/tz.jpg",
  "./assets/photos/ua.jpg",
  "./assets/photos/ug.jpg",
  "./assets/photos/us.jpg",
  "./assets/photos/uy.jpg",
  "./assets/photos/uz.jpg",
  "./assets/photos/va.jpg",
  "./assets/photos/vc.jpg",
  "./assets/photos/ve.jpg",
  "./assets/photos/vn.jpg",
  "./assets/photos/vu.jpg",
  "./assets/photos/ws.jpg",
  "./assets/photos/xk.jpg",
  "./assets/photos/ye.jpg",
  "./assets/photos/za.jpg",
  "./assets/photos/zm.jpg",
  "./assets/photos/zw.jpg",
  "./assets/audio/music/accordion_musette.m4a",
  "./assets/audio/music/alphorn_alpine.m4a",
  "./assets/audio/music/bagpipes_celtic.m4a",
  "./assets/audio/music/balalaika_slavic.m4a",
  "./assets/audio/music/balkan_folk.m4a",
  "./assets/audio/music/bandoneon_tango.m4a",
  "./assets/audio/music/banjo_north_america.m4a",
  "./assets/audio/music/bouzouki_greek.m4a",
  "./assets/audio/music/celtic_harp.m4a",
  "./assets/audio/music/central_african_folk.m4a",
  "./assets/audio/music/central_europe_folk.m4a",
  "./assets/audio/music/charango_andean.m4a",
  "./assets/audio/music/dan_bau_vietnam.m4a",
  "./assets/audio/music/darbuka_middle_east.m4a",
  "./assets/audio/music/didgeridoo_australia.m4a",
  "./assets/audio/music/djembe_balafon_africa.m4a",
  "./assets/audio/music/duduk_armenia.m4a",
  "./assets/audio/music/east_african_ngoma.m4a",
  "./assets/audio/music/erhu_china.m4a",
  "./assets/audio/music/flamenco_guitar.m4a",
  "./assets/audio/music/gamelan_indonesia.m4a",
  "./assets/audio/music/gayageum_korea.m4a",
  "./assets/audio/music/german_folk.m4a",
  "./assets/audio/music/guzheng_china.m4a",
  "./assets/audio/music/himalayan_folk.m4a",
  "./assets/audio/music/indian_ocean_percussion.m4a",
  "./assets/audio/music/italian_folk.m4a",
  "./assets/audio/music/kantele_nordic.m4a",
  "./assets/audio/music/khaen_southeast_asia.m4a",
  "./assets/audio/music/komuz_central_asia.m4a",
  "./assets/audio/music/kora_west_africa.m4a",
  "./assets/audio/music/koto_japan.m4a",
  "./assets/audio/music/krar_ethiopia.m4a",
  "./assets/audio/music/manifest.json",
  "./assets/audio/music/marimba_latin.m4a",
  "./assets/audio/music/mbira_southern_africa.m4a",
  "./assets/audio/music/morin_khuur_mongolia.m4a",
  "./assets/audio/music/nepali_sarangi.m4a",
  "./assets/audio/music/nyckelharpa_nordic.m4a",
  "./assets/audio/music/oud_arabic.m4a",
  "./assets/audio/music/paraguayan_guitar.m4a",
  "./assets/audio/music/polish_baltic_folk.m4a",
  "./assets/audio/music/polynesian_pacific.m4a",
  "./assets/audio/music/portuguese_fado.m4a",
  "./assets/audio/music/russian_balalaika.m4a",
  "./assets/audio/music/samba_brazil.m4a",
  "./assets/audio/music/santoor_persia.m4a",
  "./assets/audio/music/saz_turkey.m4a",
  "./assets/audio/music/shakuhachi_japan.m4a",
  "./assets/audio/music/sitar_raga.m4a",
  "./assets/audio/music/steelpan_caribbean.m4a",
  "./assets/audio/music/tabla_rhythm.m4a",
  "./assets/audio/music/valiha_madagascar.m4a",
  "./assets/audio/music/zampona_andean.m4a"
];

const MEDIA_PRECACHE_CHUNK_SIZE = 24;

async function precacheUrl(cache, url) {
  try {
    const response = await fetch(url, { cache: 'no-cache' });
    if (response && response.status === 200) {
      await cache.put(url, response.clone());
    }
  } catch {
    // Never block SW install if a single asset fails on a slow/intermittent link
  }
}

async function precacheInChunks(cache, urls, chunkSize = MEDIA_PRECACHE_CHUNK_SIZE) {
  for (let i = 0; i < urls.length; i += chunkSize) {
    const chunk = urls.slice(i, i + chunkSize);
    await Promise.allSettled(chunk.map((url) => precacheUrl(cache, url)));
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(async (cache) => {
        // 1. Precache core shell, bundles, JSON datasets, and globe textures first
        await Promise.allSettled(PRECACHE_URLS.map((url) => precacheUrl(cache, url)));
        // 2. Precache all bundled planetary media in polite parallel chunks of 24
        if (Array.isArray(PRECACHE_MEDIA_URLS) && PRECACHE_MEDIA_URLS.length > 0) {
          await precacheInChunks(cache, PRECACHE_MEDIA_URLS, MEDIA_PRECACHE_CHUNK_SIZE);
        }
      })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

function isNavigationOrHtml(request, url) {
  if (request.mode === 'navigate') return true;
  if (url.pathname.endsWith('/') || url.pathname.endsWith('.html')) return true;
  const accept = request.headers.get('accept') || '';
  return accept.includes('text/html');
}

function isStaleWhileRevalidateAsset(url) {
  return /\.(?:js|mjs|css|json)$/i.test(url.pathname);
}

function isImmutableMedia(url) {
  return /\.(?:jpe?g|png|webp|svg|m4a|mp3|ogg|opus|wav)$/i.test(url.pathname);
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  if (request.method !== 'GET') return;

  let url;
  try {
    url = new URL(request.url);
  } catch {
    return;
  }

  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (url.origin !== self.location.origin) return;

  // 1. Network-first for HTML / document navigations (always fresh shell online)
  if (isNavigationOrHtml(request, url)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() =>
          caches.match(request, { ignoreSearch: true })
            .then((cached) => {
              if (cached) return cached;
              if (url.pathname.endsWith('voyage.html')) {
                return caches.match('./voyage.html', { ignoreSearch: true })
                  .then((v) => v || caches.match('./index.html', { ignoreSearch: true }));
              }
              return caches.match('./index.html', { ignoreSearch: true });
            })
            .then((fallback) => fallback || new Response('Offline', { status: 503, statusText: 'Offline' }))
        )
    );
    return;
  }

  // 2. Stale-while-revalidate for JS, CSS, and JSON datasets (instant load + automatic fresh redeploy)
  if (isStaleWhileRevalidateAsset(url)) {
    event.respondWith(
      caches.open(CACHE_NAME).then((cache) =>
        cache.match(request, { ignoreSearch: true }).then((cached) => {
          const networkPromise = fetch(request)
            .then((response) => {
              if (response && response.status === 200) {
                cache.put(request, response.clone()).catch(() => {});
              }
              return response;
            })
            .catch(() => null);

          if (cached) {
            event.waitUntil(networkPromise);
            return cached;
          }
          return networkPromise.then(
            (res) => res || new Response('', { status: 503, statusText: 'Offline' })
          );
        })
      )
    );
    return;
  }

  // 3. Cache-first for immutable media (textures, photos, audio recordings, icons)
  if (isImmutableMedia(url)) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then((cached) => {
        if (cached) return cached;
        return fetch(request)
          .then((response) => {
            if (response && response.status === 200) {
              const copy = response.clone();
              caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
            }
            return response;
          })
          .catch(() => new Response('', { status: 503, statusText: 'Offline' }));
      })
    );
    return;
  }

  // Fallback: stale-while-revalidate for any other same-origin GET asset
  event.respondWith(
    caches.match(request, { ignoreSearch: true }).then((cached) => {
      const networkPromise = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => null);
      if (cached) {
        event.waitUntil(networkPromise);
        return cached;
      }
      return networkPromise.then(
        (res) => res || new Response('', { status: 503, statusText: 'Offline' })
      );
    })
  );
});
