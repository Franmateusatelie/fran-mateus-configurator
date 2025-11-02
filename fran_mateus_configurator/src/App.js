import React, {useState, useEffect} from 'react';

const MODELOS = [
  { id: 'front', nome_pt: 'Frente', nome_en: 'Front', img: '/images/WhatsApp Image 2025-11-01 at 11.41.41 (1).jpeg' },
  { id: 'back', nome_pt: 'Costas', nome_en: 'Back', img: '/images/WhatsApp Image 2025-11-01 at 11.41.41.jpeg' },
  { id: 'side', nome_pt: 'Lateral', nome_en: 'Side', img: '/images/WhatsApp Image 2025-11-01 at 11.41.39.jpeg' },
  { id: 'angle', nome_pt: 'Diagonal', nome_en: 'Angled', img: '/images/WhatsApp Image 2025-11-01 at 11.41.38.jpeg' },
];

const CORES = ['Pink', 'Preto', 'Roxo', 'Lilás', 'Azul Royal'];
const CURSORES = ['Dourado', 'Prata', 'Rosê'];
const PATCHES = ['Coração','Borboleta','Flor'];

export default function App(){
  const [lang, setLang] = useState('pt');
  useEffect(()=>{
    const browserLang = navigator.language || navigator.userLanguage;
    if(browserLang && browserLang.startsWith('en')) setLang('en');
  },[]);
  const t = (pt,en)=> lang==='pt'?pt:en;

  const [modelo, setModelo] = useState(MODELOS[0].id);
  const [cor, setCor] = useState(CORES[0]);
  const [cursor, setCursor] = useState(CURSORES[0]);
  const [nome, setNome] = useState('');
  const [patch, setPatch] = useState(null);
  const [qtd, setQtd] = useState(1);
  const [custom, setCustom] = useState(null);

  function handleUpload(e){
    const f = e.target.files[0];
    if(!f) return;
    const url = URL.createObjectURL(f);
    setCustom(url);
  }

  function buildWhatsApp(){
    const phone = '554899386117'; // provided number without + or spaces
    const chosen = MODELOS.find(m => m.id===modelo);
    const parts_pt = [
      `Olá! Gostaria de fazer um pedido personalizado:`,
      `Marca: Fran Mateus`,
      `Modelo: ${chosen.nome_pt}`,
      `Cor da mochila: ${cor}`,
      `Cor dos cursores: ${cursor}`,
      `Nome para bordar: ${nome||'---'}`,
      `Desenho: ${patch||'---'}`,
      `Quantidade: ${qtd}`,
      custom ? 'Cliente anexou imagem de referência.' : ''
    ];
    const parts_en = [
      `Hello! I'd like to make a custom order:`,
      `Brand: Fran Mateus`,
      `Model: ${chosen.nome_en}`,
      `Backpack color: ${cor}`,
      `Zipper color: ${cursor}`,
      `Name to embroider: ${nome||'---'}`,
      `Design: ${patch||'---'}`,
      `Quantity: ${qtd}`,
      custom ? 'Customer attached a reference image.' : ''
    ];
    const text = encodeURIComponent((lang==='pt'?parts_pt:parts_en).join('\n'));
    return `https://wa.me/${phone}?text=${text}`;
  }

  const chosenImg = MODELOS.find(m=>m.id===modelo).img;

  return (
    <div className="page">
      <header className="header">
        <img src="/images/ChatGPT Image 1_11_2025, 13_19_43.png" alt="Fran Mateus" className="logo"/>
        <div className="title">{t('Monte sua mochila personalizada agora','Build your custom backpack now')}</div>
        <div className="langToggle">
          <button onClick={()=>setLang(lang==='pt'?'en':'pt')}>{lang==='pt'?'EN':'PT'}</button>
        </div>
      </header>

      <main className="main">
        <section className="left">
          <h3>{t('Escolha o modelo','Choose model')}</h3>
          <div className="models">
            {MODELOS.map(m=>(
              <button key={m.id} className={m.id===modelo?'active':''} onClick={()=>setModelo(m.id)}>
                <img src={m.img} alt={m.nome_pt} />
                <div>{t(m.nome_pt,m.nome_en)}</div>
              </button>
            ))}
          </div>

          <h3>{t('Cor da mochila','Backpack color')}</h3>
          <div className="chipRow">
            {CORES.map(c=>(
              <button key={c} className={c===cor?'active':''} onClick={()=>setCor(c)}>{c}</button>
            ))}
          </div>

          <h3>{t('Cor dos cursores','Zipper color')}</h3>
          <div className="chipRow">
            {CURSORES.map(c=>(
              <button key={c} className={c===cursor?'active':''} onClick={()=>setCursor(c)}>{c}</button>
            ))}
          </div>

          <h3>{t('Nome para bordar','Name to embroider')}</h3>
          <input value={nome} onChange={e=>setNome(e.target.value)} placeholder={t('Ex: Professora Helena','Ex: Professor Helen')} />

          <h3>{t('Desenho para bordar','Design to embroider')}</h3>
          <div className="chipRow">
            {PATCHES.map(p=>(
              <button key={p} className={p===patch?'active':''} onClick={()=>setPatch(p)}>{p}</button>
            ))}
          </div>

          <h3>{t('Quantidade','Quantity')}</h3>
          <input type="number" min="1" value={qtd} onChange={e=>setQtd(e.target.value)} />

          <h3>{t('Imagem de referência (opcional)','Reference image (optional)')}</h3>
          <input type="file" accept="image/*" onChange={handleUpload} />

          <a className="waButton" href={buildWhatsApp()} target="_blank" rel="noreferrer">{t('Enviar pedido para o WhatsApp','Send order to WhatsApp')}</a>
        </section>

        <aside className="right">
          <div className="previewCard">
            <img src={chosenImg} alt="preview" className="previewImg"/>
            <div className="previewDetails">
              <div><strong>{t('Modelo','Model')}:</strong> {t(MODELOS.find(m=>m.id===modelo).nome_pt,MODELOS.find(m=>m.id===modelo).nome_en)}</div>
              <div><strong>{t('Cor','Color')}:</strong> {cor}</div>
              <div><strong>{t('Cursores','Zipper')}:</strong> {cursor}</div>
              <div><strong>{t('Bordado','Embroider')}:</strong> {nome||'---'}</div>
              <div><strong>{t('Desenho','Design')}:</strong> {patch||'---'}</div>
              <div><strong>{t('Quantidade','Qty')}:</strong> {qtd}</div>
              {custom && (<div className="customPreview"><img src={custom} alt="custom"/></div>)}
            </div>
          </div>
          <div className="note">{t('Depois de enviar no WhatsApp, confirme com a cliente e combine o envio internacional.','After sending on WhatsApp, confirm details with the customer and arrange international shipping.')}</div>
        </aside>
      </main>

      <footer className="footer">
        <div>Fran Mateus</div>
        <div className="socials">
          <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a> · <a href="https://wa.me/554899386117" target="_blank" rel="noreferrer">WhatsApp</a> · <a href="mailto:contato@franmateus.com">Email</a>
        </div>
      </footer>
    </div>
  );
}
