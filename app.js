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
   {photo:'photo-1515886657613-9f3515b0c78f',label:'01 / SOFT FEMININE',title:'로맨틱 데이트 룩',desc:'파스텔 니트 + 플레어 스커트 + 메리제인'},
   {photo:'photo-1490481651871-ab68de25d43d',label:'02 / ROMANTIC LAYER',title:'플로럴 레이어드',desc:'플라워 블라우스 + 가벼운 레이어드 스커트'},
   {photo:'photo-1525507119028-ed4c629a60a3',label:'03 / SWEET WEEKEND',title:'스위트 주말 룩',desc:'리본 디테일 톱 + 부드러운 실루엣'},
   {photo:'photo-1485230895905-ec40ba36b9bc',label:'04 / CAFE DATE',title:'파스텔 카페 룩',desc:'크롭 가디건 + 하이웨이스트 스커트'}
  ],
  '시크':[
   {photo:'photo-1539109136881-3be0616acf4b',label:'01 / MODERN TAILORING',title:'모던 테일러링',desc:'구조적인 재킷 + 스트레이트 슬랙스'},
   {photo:'photo-1509631179647-0177331693ae',label:'02 / CITY MONOCHROME',title:'시티 모노크롬',desc:'차콜 톱 + 롱 아우터 + 앵클부츠'},
   {photo:'photo-1487222477894-8943e31ef7b2',label:'03 / EVENING CHIC',title:'이브닝 시크',desc:'슬림한 원피스 + 미니멀 액세서리'},
   {photo:'photo-1483985988355-763728e1935b',label:'04 / COOL DAILY',title:'쿨 데일리 룩',desc:'레더 포인트 + 데님 + 날렵한 슈즈'}
  ],
  '청순':[
   {photo:'photo-1551232864-3f0890e580d9',label:'01 / PURE & SOFT',title:'퓨어 소프트 룩',desc:'아이보리 니트 + 깨끗한 라인의 스커트'},
   {photo:'photo-1544441893-675973e31985',label:'02 / CLEAN LAYER',title:'클린 레이어드',desc:'화이트 셔츠 + 라이트 톤 데님'},
   {photo:'photo-1566206091558-7f218b696731',label:'03 / FRESH DAY',title:'프레시 데이 룩',desc:'소프트 컬러 카디건 + 플리츠 스커트'},
   {photo:'photo-1485968579580-b6d095142e6e',label:'04 / SOFT KNIT',title:'소프트 니트 데이',desc:'가벼운 니트 + 내추럴 롱 스커트'}
  ],
  '힙한 스트릿':[
   {photo:'photo-1523398002811-999ca8dec234',label:'01 / OVERSIZED STREET',title:'오버핏 스트릿',desc:'박시 티셔츠 + 와이드 데님 + 스니커즈'},
   {photo:'photo-1529139574466-a303027c1d8b',label:'02 / CITY CARGO',title:'시티 카고 룩',desc:'유틸리티 재킷 + 카고 팬츠 + 볼캡'},
   {photo:'photo-1524504388940-b1c1722653e1',label:'03 / SPORTY MIX',title:'스포티 스트릿 믹스',desc:'스포티 톱 + 루즈 팬츠 + 청키 스니커즈'},
   {photo:'photo-1496747611176-843222e1e57c',label:'04 / DENIM STREET',title:'데님 레이어 스트릿',desc:'데님 아우터 + 그래픽 티셔츠 + 와이드 팬츠'}
  ],
  '미니멀':[
   {photo:'photo-1594633312681-425c7b97ccd1',label:'01 / CLEAN ESSENTIAL',title:'클린 에센셜',desc:'베이직 셔츠 + 와이드 슬랙스'},
   {photo:'photo-1539533018447-63fcce2678e3',label:'02 / QUIET LAYER',title:'콰이어트 레이어드',desc:'파인 니트 + 롱 코트 + 로퍼'},
   {photo:'photo-1515377905703-c4788e51af15',label:'03 / EVERYDAY EDIT',title:'에센셜 데일리',desc:'톤온톤 톱 + 스트레이트 팬츠'},
   {photo:'photo-1503342217505-b0a15ec3261c',label:'04 / SOFT STRUCTURE',title:'소프트 구조미',desc:'심플한 재킷 + 정돈된 데님 + 미니백'}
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
 <section class="lookbook"><div class="lookbook-heading"><div><p class="eyebrow">YOUR LOOKBOOK / 03</p><h4>${vibe} 무드로 완성한 3가지 룩</h4></div><p>서로 다른 사진으로 보는<br>하나의 스타일 방향</p></div>
 <div class="look-grid">
 ${selected.map((look,i)=>`<article class="look-card"><img src="${img(look.photo)}" alt="${look.title} 패션 스타일 참고 이미지" loading="lazy"><div><span>${look.label}</span><h5>${look.title}</h5><p>${look.desc}</p></div></article>`).join('')}
 </div><p class="lookbook-note">세 사진은 선택한 분위기 안에서 서로 다른 코디 아이디어를 보여주는 참고용 이미지입니다. 실제 구매 상품이나 사용자 사진을 합성한 결과는 아닙니다.</p></section>
 <div style="margin-top:18px"><span class="result-tag">2026 F/W</span><span class="result-tag">PERSONAL FIT</span><span class="result-tag">STYLE EDIT</span></div>
 <p class="privacy-note">안내: 현재 버전은 사용자가 선택한 항목을 바탕으로 한 규칙 기반 스타일 제안입니다. 사진 속 얼굴·체형을 자동 판독하거나 실제 AI 모델이 이미지를 분석한 결과는 아닙니다. 정확한 자동 분석을 위해서는 별도의 비전 AI 백엔드 연결이 필요합니다.</p>`;
 result.scrollIntoView({behavior:'smooth',block:'start'});
});
