const previews=[['facePhoto','facePreview'],['bodyPhoto','bodyPreview']];
previews.forEach(([inputId,imgId])=>{const input=document.getElementById(inputId),img=document.getElementById(imgId);input.addEventListener('change',()=>{const file=input.files&&input.files[0];if(!file)return;if(!file.type.startsWith('image/')){alert('이미지 파일을 선택해 주세요.');return;}img.src=URL.createObjectURL(file);input.closest('.upload-box').classList.add('has-image');});});

const form=document.getElementById('stylist-form');
form.addEventListener('submit',e=>{
 e.preventDefault();
 const data=new FormData(form),get=k=>data.get(k);
 const color=get('color')||'퍼스널 컬러 미선택',face=get('face')||'얼굴형 미선택',vibe=get('vibe')||'미니멀',body=get('body')||'체형 미선택',fit=get('fit'),occasion=get('occasion');
 const colorAdvice={'봄 웜톤':'아이보리, 피치, 코랄, 따뜻한 베이지를 얼굴 가까이에 배치해 생기를 살려보세요.','여름 쿨톤':'라벤더, 소프트 블루, 로즈 핑크, 쿨 그레이처럼 부드러운 색을 추천해요.','가을 웜톤':'카멜, 초콜릿, 올리브, 테라코타 등 깊이 있는 어스 톤을 활용해 보세요.','겨울 쿨톤':'블랙, 퓨어 화이트, 버건디, 네이비처럼 선명한 대비를 살려보세요.'};
 const faceAdvice={'둥근형':'브이넥과 세로 절개, 길게 떨어지는 재킷으로 시선을 자연스럽게 세로로 연결해 보세요.','계란형':'대부분의 넥라인과 안경·액세서리 형태를 폭넓게 시도하기 좋아요.','각진형':'라운드 넥, 부드러운 소재, 곡선형 액세서리로 인상을 유연하게 연출해 보세요.','긴형':'보트넥·카라 디테일과 가로 방향의 레이어드로 균형을 만들어 보세요.','하트형':'스퀘어넥이나 부드러운 라운드넥, 하체에 자연스러운 볼륨을 더한 균형을 추천해요.'};
 const bodyAdvice={'삼각형':'상체에 밝은 컬러·카라·숄더 디테일을 더하고 하의는 스트레이트 또는 세미와이드로 매끄럽게 연결해 보세요.','역삼각형':'상체는 심플한 톤과 부드러운 어깨선, 하체는 와이드 팬츠나 플리츠로 볼륨 밸런스를 맞춰보세요.','직사각형':'벨트·랩 디자인·크롭 재킷으로 허리선을 만들고 상하의 소재를 달리해 입체감을 더해 보세요.','모래시계형':'허리선을 살리는 랩 톱, 테일러드 재킷, 하이웨이스트 하의로 균형 있는 실루엣을 강조해 보세요.','둥근형':'몸을 조이지 않는 브이넥과 오픈형 아우터, 세로로 흐르는 원단으로 편안한 라인을 만들어 보세요.'};
 const colorText=colorAdvice[color]||'창가의 자연광에서 흰색과 아이보리 천을 번갈아 얼굴 아래 대보고 피부가 맑아 보이는 쪽을 확인해 보세요.';
 const faceText=faceAdvice[face]||'얼굴형은 사진 각도와 헤어스타일에 따라 달라 보일 수 있어요. 직접 선택한 얼굴형을 기준으로 스타일링해요.';
 const bodyText=bodyAdvice[body]||'체형은 사진 한 장만으로 단정하지 않아요. 편안하게 느끼는 핏과 원하는 실루엣을 기준으로 선택해 주세요.';
 const baseLook=body==='삼각형'?'밝은 니트 + 구조적인 숏 재킷 + 세미와이드 슬랙스':body==='역삼각형'?'심플한 브이넥 톱 + 플리츠 와이드 팬츠 + 롱 코트':body==='직사각형'?'허리선 잡힌 재킷 + 이너 톤온톤 + 하이웨이스트 팬츠':body==='모래시계형'?'랩 니트 + 테일러드 팬츠 + 허리선이 보이는 코트':'오픈 칼라 니트 + 스트레이트 팬츠 + 롱라인 아우터';
 const looks={
  '러블리':[
   {photo:'https://www.stylen.co/public/uploads/2026/03/Pink-Floral-Midi-Dress-Outfit-Inspiration-for-a-Soft-Romantic-Day-Look.jpg',label:'01 / FLORAL DATE',title:'플로럴 데이트 드레스',desc:'핑크 플로럴 원피스 + 화이트 스트랩 샌들 + 미니 핸드백'},
   {photo:'https://c.imgz.jp/641/59433641/59433641b_174_d_500.jpg',label:'02 / KNIT & LACE',title:'니트와 레이스 스커트',desc:'더스티 핑크 카디건 + 플로럴 레이스 스커트 + 앵클부츠'},
   {photo:'https://romantic-fairytale.com/cdn/shop/files/20251028_155247.jpg?v=1761634671&width=548',label:'03 / VINTAGE ROMANCE',title:'빈티지 로맨틱 룩',desc:'플로럴 코르셋 원피스 + 레이스 핑크 카디건 + 발레 플랫'}
  ],
  '시크':[
   {photo:'https://www.ruxara.ru/upload/iblock/617/hwcq695kszfcv7ozz1n0sduoqkdwudfn.jpg',label:'01 / BLACK TAILORING',title:'블랙 테일러드 셋업',desc:'블랙 싱글 재킷 + 와이드 슬랙스 + 포인티드 힐'},
   {photo:'https://media.vogue.co.uk/photos/67b481827aa58f32fbda3047/2%3A3/w_2560%2Cc_limit/GettyImages-1717473224.jpg',label:'02 / CITY MONOCHROME',title:'시티 모노크롬',desc:'블랙 롱 코트 + 블랙 셔츠 + 핀스트라이프 팬츠'},
   {photo:'https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/Q76339s4.jpg?im=Resize%2Cwidth%3D750',label:'03 / EVENING SATIN',title:'이브닝 새틴 드레스',desc:'블랙 원숄더 새틴 드레스 + 미니 클러치 + 힐'}
  ],
  '청순':[
   {photo:'https://sc3.locondo.jp/contents/commodity_image/PR/PR5779EW024452_1_l.jpg',label:'01 / PASTEL CARDIGAN',title:'소프트 블루 데일리',desc:'파스텔 블루 카디건 + 아이보리 플리츠 스커트 + 화이트 로퍼'},
   {photo:'https://public.urbanasia.com/images/post/2022/02/10/1644476009-Cardigan-dan-denim-jeans-%28Pinterest-Fashion-Jackson%29.JPG',label:'02 / WHITE CARDIGAN',title:'화이트 카디건 데님',desc:'화이트 니트 카디건 + 라이트 블루 스트레이트 데님 + 베이지 숄더백'},
   {photo:'https://levi.com.ph/cdn/shop/files/WT_001RP-0002_EAS_PS_ON_DA_38b4e219-b42c-49b0-af38-a1e1f095befe_860x945_crop_center.progressive.jpg?v=1737607268',label:'03 / SOFT BLOUSE',title:'화이트 블라우스 룩',desc:'핀턱 화이트 블라우스 + 하이웨이스트 라이트 데님'}
  ],
  '힙한 스트릿':[
   {photo:'https://cdn.shop-list.com/res/up/shoplist/shp/__thum370__/wego/WE23SP01-M0016/18.jpg',label:'01 / HOODIE & CARGO',title:'후디 카고 스트릿',desc:'화이트 오버핏 후디 + 올리브 카고 팬츠 + 스니커즈'},
   {photo:'https://assets.superbalistcdn.co.za/860x1252/filters%3Aquality%2875%29%3Aformat%28jpg%29/3213600/original.jpg',label:'02 / GRAPHIC ZIP HOODIE',title:'그래픽 집업 스트릿',desc:'다크 그레이 그래픽 집업 후디 + 루즈 데님 + 스니커즈'},
   {photo:'https://okprompt.in/uploads/posts/street-style-full-body-girl-with-oversized-hoodie-urban-fashion-look-fashion-photo-prompts-27.webp',label:'03 / OVERSIZED HOODIE',title:'오버핏 후디 카고 룩',desc:'올리브 오버핏 후디 + 브라운 카고 팬츠 + 화이트 스니커즈'}
  ],
  '미니멀':[
   {photo:'https://www.sefr-online.com/_next/image?q=75&url=https%3A%2F%2Fsefr.centracdn.net%2Fclient%2Fdynamic%2Fimages%2F1553_fc3899e42f-16_nantia_trouser_austere_beige_cotton_0813-large.jpg&w=1920',label:'01 / WHITE & BEIGE',title:'화이트 셔츠 에센셜',desc:'클린 화이트 셔츠 + 베이지 와이드 트라우저 + 심플 플랫슈즈'},
   {photo:'https://cdn.clothbase.com/uploads/f220857e-afac-4605-8dde-e2c80b3e4375/P00773456_b1.jpg',label:'02 / CAMEL LAYERS',title:'카멜 톤온톤 레이어',desc:'베이지 브이넥 니트 + 카멜 롱 코트 + 와이드 팬츠'},
   {photo:'https://www.uniqlo.com/tw/hmall/test/u0000000020207/sku/561/COL30.jpg',label:'03 / SOFT NEUTRALS',title:'소프트 뉴트럴 룩',desc:'라이트 베이지 니트 + 스트레이트 트라우저 + 로퍼'}
  ]
 };
 const selected=looks[vibe]||looks['미니멀'];
 const img=(id)=>id.startsWith('http')?id:'https://images.unsplash.com/'+id+'?auto=format&fit=crop&w=900&q=85';
 const result=document.getElementById('results');
 result.hidden=false;
 result.innerHTML=`
 <p class="eyebrow">YOUR PERSONAL STYLE REPORT</p><h3>당신을 위한 스타일 제안</h3>
 <div class="result-columns"><div class="result-block"><h4>01. 퍼스널 컬러 · ${color}</h4><p>${colorText}</p><h4>02. 얼굴 이미지 · ${face}</h4><p>${faceText}</p></div>
 <div class="result-block"><h4>03. 체형 밸런스 · ${body}</h4><p>${bodyText}</p><h4>04. 추천 코디</h4><p><b>${baseLook}</b><br>선호 핏: ${fit}<br>착용 상황: ${occasion}<br>원하는 분위기: ${vibe}</p></div></div>
 <section class="lookbook"><div class="lookbook-heading"><div><p class="eyebrow">YOUR LOOKBOOK / 05</p><h4>${vibe} 무드로 완성한 3가지 룩</h4></div><p>스타일마다 다른 코디 3가지<br>각 룩에 맞춘 이미지 큐레이션</p></div>
 <div class="look-grid">
 ${selected.map((look,i)=>`<article class="look-card"><img src="${img(look.photo)}" alt="${look.title} 패션 스타일 참고 이미지" loading="lazy"><div><span>${look.label}</span><h5>${look.title}</h5><p>${look.desc}</p></div></article>`).join('')}
 </div><p class="lookbook-note">세 사진은 선택한 분위기 안에서 서로 다른 코디 아이디어를 보여주는 참고용 이미지입니다. 실제 구매 상품이나 사용자 사진을 합성한 결과는 아닙니다.</p></section>
 <div style="margin-top:18px"><span class="result-tag">2026 F/W</span><span class="result-tag">PERSONAL FIT</span><span class="result-tag">STYLE EDIT</span></div>
 <p class="privacy-note">안내: 현재 버전은 사용자가 선택한 항목을 바탕으로 한 규칙 기반 스타일 제안입니다. 사진 속 얼굴·체형을 자동 판독하거나 실제 AI 모델이 이미지를 분석한 결과는 아닙니다. 정확한 자동 분석을 위해서는 별도의 비전 AI 백엔드 연결이 필요합니다.</p>`;
 result.scrollIntoView({behavior:'smooth',block:'start'});
});
