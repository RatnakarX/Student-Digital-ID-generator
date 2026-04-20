/* ============================================================
   Student Registration Portal — JavaScript
   ============================================================ */

   lucide.createIcons();

   /* ============================================================
      WELCOME MODAL
      ============================================================ */
   (function initWelcomeModal() {
     var overlay = document.getElementById('welcomeOverlay');
     function closeWelcome() {
       overlay.classList.add('hidden');
       setTimeout(function () { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 400);
     }
     document.getElementById('welcomeBtn').addEventListener('click', closeWelcome);
     document.getElementById('welcomeBackdrop').addEventListener('click', closeWelcome);
     lucide.createIcons();
   })();
   
   /* ============================================================
      THEME
      ============================================================ */
   (function initTheme() {
     var saved = localStorage.getItem('portal-theme') || 'dark';
     document.documentElement.setAttribute('data-theme', saved);
     document.getElementById('themeToggle').addEventListener('click', function () {
       var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
       document.documentElement.setAttribute('data-theme', next);
       localStorage.setItem('portal-theme', next);
     });
     lucide.createIcons();
   })();
   
   /* ============================================================
      CUSTOM CURSOR
      ============================================================ */
   (function initCursor() {
     var dot = document.getElementById('cursorDot'), ring = document.getElementById('cursorRing');
     var canvas = document.getElementById('trailCanvas'), ctx = canvas.getContext('2d');
     var mouseX = -100, mouseY = -100, ringX = -100, ringY = -100;
     var isVisible = false, particles = [], maxP = 40;
     var colors = ['#FF4D6D', '#00F5D4', '#FFD166'];
     function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
     resize(); window.addEventListener('resize', resize);
     document.addEventListener('mousemove', function (e) {
       mouseX = e.clientX; mouseY = e.clientY;
       dot.style.left = mouseX + 'px'; dot.style.top = mouseY + 'px';
       if (!isVisible) { isVisible = true; dot.style.opacity = '1'; ring.style.opacity = '1'; }
       if (particles.length < maxP) particles.push({ x: mouseX+(Math.random()-0.5)*4, y: mouseY+(Math.random()-0.5)*4, size: Math.random()*2.5+0.8, life: 1, decay: Math.random()*0.025+0.02, vx: (Math.random()-0.5)*0.8, vy: (Math.random()-0.5)*0.8, color: colors[Math.floor(Math.random()*colors.length)] });
     });
     document.addEventListener('mouseleave', function () { isVisible = false; dot.style.opacity = '0'; ring.style.opacity = '0'; });
     document.addEventListener('mouseenter', function () { isVisible = true; dot.style.opacity = '1'; ring.style.opacity = '1'; });
     function animRing() { ringX += (mouseX-ringX)*0.12; ringY += (mouseY-ringY)*0.12; ring.style.left = ringX+'px'; ring.style.top = ringY+'px'; requestAnimationFrame(animRing); }
     animRing();
     function animP() { ctx.clearRect(0,0,canvas.width,canvas.height); for (var i=particles.length-1;i>=0;i--) { var p=particles[i]; p.x+=p.vx; p.y+=p.vy; p.life-=p.decay; if (p.life<=0) { particles.splice(i,1); continue; } ctx.save(); ctx.globalAlpha=p.life*0.5; ctx.beginPath(); ctx.arc(p.x,p.y,Math.max(0.1,p.size*p.life),0,Math.PI*2); ctx.fillStyle=p.color; ctx.shadowColor=p.color; ctx.shadowBlur=8; ctx.fill(); ctx.restore(); } requestAnimationFrame(animP); }
     animP();
     document.addEventListener('mousedown', function () { ring.classList.add('clicking'); });
     document.addEventListener('mouseup', function () { ring.classList.remove('clicking'); });
   
     function setupH() {
       document.querySelectorAll('.btn-primary, .form-input, .form-select').forEach(function (el) { el.addEventListener('mouseenter', function () { ring.className='cursor-ring hovering'; dot.style.background='var(--accent-bright)'; dot.style.boxShadow='0 0 14px var(--accent-glow), 0 0 28px var(--accent-glow)'; }); el.addEventListener('mouseleave', reset); });
       document.querySelectorAll('.btn-secondary, .quiz-option').forEach(function (el) { el.addEventListener('mouseenter', function () { ring.className='cursor-ring hovering-mint'; dot.style.background='var(--mint)'; dot.style.boxShadow='0 0 14px var(--mint-glow), 0 0 28px var(--mint-glow)'; }); el.addEventListener('mouseleave', reset); });
       document.querySelectorAll('.btn-print').forEach(function (el) { el.addEventListener('mouseenter', function () { ring.className='cursor-ring hovering-gold'; dot.style.background='var(--gold)'; dot.style.boxShadow='0 0 14px var(--gold-glow), 0 0 28px var(--gold-glow)'; }); el.addEventListener('mouseleave', reset); });
       var te = document.getElementById('themeToggle');
       if (te) { te.addEventListener('mouseenter', function () { ring.className='cursor-ring hovering'; dot.style.background='var(--gold)'; dot.style.boxShadow='0 0 14px var(--gold-glow), 0 0 28px var(--gold-glow)'; }); te.addEventListener('mouseleave', reset); }
       var pa = document.getElementById('photoUploadArea');
       if (pa) { pa.addEventListener('mouseenter', function () { ring.className='cursor-ring hovering'; dot.style.background='var(--mint)'; dot.style.boxShadow='0 0 14px var(--mint-glow), 0 0 28px var(--mint-glow)'; }); pa.addEventListener('mouseleave', reset); }
     }
     function reset() { ring.className='cursor-ring'; dot.style.background='var(--accent)'; dot.style.boxShadow='0 0 10px var(--accent-glow), 0 0 20px var(--accent-glow)'; }
     setupH();
     new MutationObserver(setupH).observe(document.getElementById('quizContainer'), { childList: true });
   })();
   
   /* ============================================================
      STATE
      ============================================================ */
   var currentStep = 0, totalSteps = 5, quizScore = 0, quizCurrentIndex = 0, quizAnswered = false;
   var profilePhotoDataURL = null;
   
   var formData = {
     fullName: '', email: '', dob: '', age: '', bloodGroup: '',
     fatherName: '', motherName: '', phone: '',
     studentId: '', universityName: '', department: '',
     academicYear: '', rollNumber: '', cgpa: '', password: ''
   };
   
   var quizQuestions = [
     { question: 'What is 15 + 27?', options: ['40','42','44','38'], correct: 1 },
     { question: 'What is 144 divided by 12?', options: ['10','11','12','13'], correct: 2 },
     { question: 'What is the square root of 81?', options: ['7','8','9','10'], correct: 2 },
     { question: 'What is 17 x 6?', options: ['92','100','102','108'], correct: 2 },
     { question: 'What is 256 - 138?', options: ['108','118','128','138'], correct: 1 }
   ];
   
   var FALLBACK_PHOTO = 'https://picsum.photos/seed/mountain-lake/200/250.jpg';
   
   /* ============================================================
      UTILITIES
      ============================================================ */
   function showToast(msg, type) { var c=document.getElementById('toastContainer'), t=document.createElement('div'); t.className='toast '+type; t.innerHTML='<i data-lucide="'+(type==='error'?'alert-circle':'check-circle')+'" style="width:18px;height:18px;flex-shrink:0"></i><span>'+msg+'</span>'; c.appendChild(t); lucide.createIcons({nodes:[t]}); setTimeout(function(){if(t.parentNode)t.parentNode.removeChild(t);},3200); }
   function showValidation(id,msg,isErr){var el=document.getElementById(id);if(!el)return;el.textContent=msg;el.className='validation-msg show '+(isErr?'error':'success');}
   function clearValidation(id){var el=document.getElementById(id);if(!el)return;el.className='validation-msg';el.textContent='';}
   function setInputState(inp,st){inp.classList.remove('valid','invalid');if(st)inp.classList.add(st);}
   function flashSuccess(){var o=document.getElementById('successOverlay');o.classList.remove('show');void o.offsetWidth;o.classList.add('show');setTimeout(function(){o.classList.remove('show');},650);}
   
   /** Calculate age from DOB string */
   function calculateAge(dobStr) {
     if (!dobStr) return '';
     var today = new Date();
     var birth = new Date(dobStr);
     var age = today.getFullYear() - birth.getFullYear();
     var monthDiff = today.getMonth() - birth.getMonth();
     if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
       age--;
     }
     return age > 0 ? age + ' years' : '';
   }
   
   /* ============================================================
      PROGRESS & NAVIGATION
      ============================================================ */
   function updateProgress() {
     document.getElementById('progressFill').style.width = (currentStep / (totalSteps - 1) * 100) + '%';
     document.querySelectorAll('.step-item').forEach(function (item, i) {
       item.classList.remove('active', 'completed');
       if (i < currentStep) { item.classList.add('completed'); item.querySelector('.step-circle').innerHTML = '<i data-lucide="check" style="width:18px;height:18px"></i>'; }
       else if (i === currentStep) { item.classList.add('active'); item.querySelector('.step-circle').textContent = i + 1; }
       else { item.querySelector('.step-circle').textContent = i + 1; }
     });
     lucide.createIcons();
   }
   
   function goToStep(step) {
     if (step < 0 || step >= totalSteps) return;
     if (step > currentStep) { if (!validateStep(currentStep)) return; flashSuccess(); }
     document.getElementById('tab' + currentStep).classList.remove('active');
     currentStep = step;
     document.getElementById('tab' + currentStep).classList.add('active');
     updateProgress();
     if (currentStep === 3 && quizCurrentIndex === 0) renderQuizQuestion();
     if (currentStep === 4) populateIdCard();
     document.querySelector('.glass-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
   }
   
   /* ============================================================
      VALIDATION — STEP 0
      ============================================================ */
   function validateStep0() {
     var valid = true;
     var fn = document.getElementById('fullName').value.trim();
     if (!fn) { showValidation('fullNameMsg','Full name is required',true); setInputState(document.getElementById('fullName'),'invalid'); valid=false; }
     else if (fn.length<3) { showValidation('fullNameMsg','Name must be at least 3 characters',true); setInputState(document.getElementById('fullName'),'invalid'); valid=false; }
     else { showValidation('fullNameMsg','Looks good',false); setInputState(document.getElementById('fullName'),'valid'); formData.fullName=fn; }
   
     var em = document.getElementById('email').value.trim();
     if (!em) { showValidation('emailMsg','Email is required',true); setInputState(document.getElementById('email'),'invalid'); valid=false; }
     else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em)) { showValidation('emailMsg','Enter a valid email address',true); setInputState(document.getElementById('email'),'invalid'); valid=false; }
     else { showValidation('emailMsg','Valid email',false); setInputState(document.getElementById('email'),'valid'); formData.email=em; }
   
     var db = document.getElementById('dob').value;
     if (!db) { showValidation('dobMsg','Date of birth is required',true); setInputState(document.getElementById('dob'),'invalid'); valid=false; }
     else if (new Date(db)>=new Date()) { showValidation('dobMsg','Date must be in the past',true); setInputState(document.getElementById('dob'),'invalid'); valid=false; }
     else { showValidation('dobMsg','Valid date',false); setInputState(document.getElementById('dob'),'valid'); formData.dob=db; }
   
     // Age is auto-calculated — store it
     formData.age = calculateAge(db);
   
     var bg = document.getElementById('bloodGroup').value;
     if (!bg) { showValidation('bloodGroupMsg','Select blood group',true); valid=false; } else { clearValidation('bloodGroupMsg'); formData.bloodGroup=bg; }
   
     var fa = document.getElementById('fatherName').value.trim();
     if (!fa) { showValidation('fatherNameMsg',"Father's name is required",true); setInputState(document.getElementById('fatherName'),'invalid'); valid=false; } else { clearValidation('fatherNameMsg'); setInputState(document.getElementById('fatherName'),'valid'); formData.fatherName=fa; }
   
     var mo = document.getElementById('motherName').value.trim();
     if (!mo) { showValidation('motherNameMsg',"Mother's name is required",true); setInputState(document.getElementById('motherName'),'invalid'); valid=false; } else { clearValidation('motherNameMsg'); setInputState(document.getElementById('motherName'),'valid'); formData.motherName=mo; }
   
     var ph = document.getElementById('phone').value.trim();
     if (!ph) { showValidation('phoneMsg','Phone number is required',true); setInputState(document.getElementById('phone'),'invalid'); valid=false; }
     else if (ph.length<10) { showValidation('phoneMsg','Enter at least 10 digits',true); setInputState(document.getElementById('phone'),'invalid'); valid=false; }
     else { showValidation('phoneMsg','Valid number',false); setInputState(document.getElementById('phone'),'valid'); formData.phone=ph; }
   
     document.getElementById('nextBtn0').disabled = !valid;
     if (!valid) showToast('Please fill all fields correctly','error');
     return valid;
   }
   
   /* ============================================================
      VALIDATION — STEP 1
      ============================================================ */
   function validateStep1() {
     var valid = true;
   
     var uni = document.getElementById('universityName').value.trim();
     if (!uni) { showValidation('universityNameMsg','University name is required',true); setInputState(document.getElementById('universityName'),'invalid'); valid=false; }
     else { clearValidation('universityNameMsg'); setInputState(document.getElementById('universityName'),'valid'); formData.universityName=uni; }
   
     var sid = document.getElementById('studentId').value.trim();
     if (!sid) { showValidation('studentIdMsg','Student ID is required',true); setInputState(document.getElementById('studentId'),'invalid'); valid=false; } else { clearValidation('studentIdMsg'); setInputState(document.getElementById('studentId'),'valid'); formData.studentId=sid; }
   
     var rn = document.getElementById('rollNumber').value.trim();
     if (!rn) { showValidation('rollNumberMsg','Roll number is required',true); setInputState(document.getElementById('rollNumber'),'invalid'); valid=false; } else { clearValidation('rollNumberMsg'); setInputState(document.getElementById('rollNumber'),'valid'); formData.rollNumber=rn; }
   
     var dep = document.getElementById('department').value;
     if (!dep) { showValidation('departmentMsg','Select department',true); valid=false; } else { clearValidation('departmentMsg'); formData.department=dep; }
   
     var yr = document.getElementById('academicYear').value;
     if (!yr) { showValidation('academicYearMsg','Select academic year',true); valid=false; } else { clearValidation('academicYearMsg'); formData.academicYear=yr; }
   
     var cg = document.getElementById('cgpa').value;
     if (!cg) { showValidation('cgpaMsg','CGPA is required',true); setInputState(document.getElementById('cgpa'),'invalid'); valid=false; }
     else if (parseFloat(cg)<0||parseFloat(cg)>10) { showValidation('cgpaMsg','CGPA must be between 0 and 10',true); setInputState(document.getElementById('cgpa'),'invalid'); valid=false; }
     else { showValidation('cgpaMsg','Valid CGPA',false); setInputState(document.getElementById('cgpa'),'valid'); formData.cgpa=cg; }
   
     document.getElementById('nextBtn1').disabled = !valid;
     if (!valid) showToast('Please fill all academic details','error');
     return valid;
   }
   
   /* ============================================================
      VALIDATION — STEPS 2 & 3
      ============================================================ */
   function validateStep2() {
     var pw=document.getElementById('password').value, cpw=document.getElementById('confirmPassword').value;
     if (pw.length<1) { showValidation('confirmPasswordMsg','Enter a password first',true); showToast('Please create a password','error'); return false; }
     if (pw!==cpw) { showValidation('confirmPasswordMsg','Passwords do not match',true); setInputState(document.getElementById('confirmPassword'),'invalid'); showToast('Passwords do not match','error'); return false; }
     showValidation('confirmPasswordMsg','Passwords match',false); setInputState(document.getElementById('confirmPassword'),'valid'); formData.password=pw; return true;
   }
   function validateStep3() { if (quizCurrentIndex<quizQuestions.length) { showToast('Please complete all quiz questions','error'); return false; } return true; }
   function validateStep(s) { switch(s){case 0:return validateStep0();case 1:return validateStep1();case 2:return validateStep2();case 3:return validateStep3();default:return true;} }
   
   /* ============================================================
      PHOTO UPLOAD
      ============================================================ */
   (function() {
     var area=document.getElementById('photoUploadArea'), input=document.getElementById('profilePhoto'),
         ph=document.getElementById('photoPlaceholder'), pv=document.getElementById('photoPreview');
     area.addEventListener('click', function() { input.click(); });
     input.addEventListener('change', function() {
       var file=this.files[0]; if(!file)return;
       if(!file.type.startsWith('image/')){showToast('Please select an image file','error');return;}
       var r=new FileReader();
       r.onload=function(e){ profilePhotoDataURL=e.target.result; pv.src=profilePhotoDataURL; pv.classList.add('visible'); ph.classList.add('hidden'); area.classList.add('has-photo'); };
       r.readAsDataURL(file);
     });
   })();
   
   /* ============================================================
      REAL-TIME LISTENERS — STEP 0
      ============================================================ */
   (function() {
     var fields=[
       {id:'fullName',m:'fullNameMsg',check:function(v){return v.trim().length>=3;},e:'Name must be at least 3 characters',ok:'Looks good'},
       {id:'email',m:'emailMsg',check:function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());},e:'Enter a valid email address',ok:'Valid email'},
       {id:'fatherName',m:'fatherNameMsg',check:function(v){return v.trim().length>0;},e:"Father's name is required",ok:''},
       {id:'motherName',m:'motherNameMsg',check:function(v){return v.trim().length>0;},e:"Mother's name is required",ok:''}
     ];
     fields.forEach(function(f){
       document.getElementById(f.id).addEventListener('input',function(){
         var v=this.value;
         if(!v){clearValidation(f.m);setInputState(this,'');}
         else if(f.check(v)){showValidation(f.m,f.ok,false);setInputState(this,'valid');}
         else{showValidation(f.m,f.e,true);setInputState(this,'invalid');}
         checkStep0Complete();
       });
     });
   
     // DOB change — calculate age
     document.getElementById('dob').addEventListener('change',function(){
       var v=this.value;
       if(!v){clearValidation('dobMsg');setInputState(this,'');document.getElementById('age').value='';}
       else if(new Date(v)>=new Date()){showValidation('dobMsg','Date must be in the past',true);setInputState(this,'invalid');document.getElementById('age').value='';}
       else{showValidation('dobMsg','Valid date',false);setInputState(this,'valid');document.getElementById('age').value=calculateAge(v);}
       checkStep0Complete();
     });
   
     document.getElementById('bloodGroup').addEventListener('change',function(){
       if(!this.value)showValidation('bloodGroupMsg','Select blood group',true);else clearValidation('bloodGroupMsg');
       checkStep0Complete();
     });
   
     var pi=document.getElementById('phone');
     pi.addEventListener('input',function(){this.value=this.value.replace(/[^0-9]/g,'');var v=this.value;if(!v){clearValidation('phoneMsg');setInputState(this,'');}else if(v.length<10){showValidation('phoneMsg','Enter at least 10 digits',true);setInputState(this,'invalid');}else{showValidation('phoneMsg','Valid number',false);setInputState(this,'valid');}checkStep0Complete();});
     pi.addEventListener('keypress',function(e){if(!/[0-9]/.test(e.key))e.preventDefault();});
   })();
   
   function checkStep0Complete(){
     var n=document.getElementById('fullName').value.trim(),e=document.getElementById('email').value.trim(),d=document.getElementById('dob').value,b=document.getElementById('bloodGroup').value,f=document.getElementById('fatherName').value.trim(),m=document.getElementById('motherName').value.trim(),p=document.getElementById('phone').value.trim();
     document.getElementById('nextBtn0').disabled=!(n.length>=3&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)&&d&&new Date(d)<new Date()&&b&&f.length>0&&m.length>0&&p.length>=10);
   }
   
   /* ============================================================
      REAL-TIME LISTENERS — STEP 1
      ============================================================ */
   (function(){
     [{id:'studentId',m:'studentIdMsg',e:'Student ID is required'},{id:'rollNumber',m:'rollNumberMsg',e:'Roll number is required'}].forEach(function(f){
       document.getElementById(f.id).addEventListener('input',function(){if(!this.value.trim()){showValidation(f.m,f.e,true);setInputState(this,'invalid');}else{clearValidation(f.m);setInputState(this,'valid');}checkStep1Complete();});
     });
     document.getElementById('universityName').addEventListener('input',function(){if(!this.value.trim()){showValidation('universityNameMsg','University name is required',true);setInputState(this,'invalid');}else{clearValidation('universityNameMsg');setInputState(this,'valid');}checkStep1Complete();});
     ['department','academicYear'].forEach(function(id){document.getElementById(id).addEventListener('change',checkStep1Complete);});
     document.getElementById('cgpa').addEventListener('input',function(){var v=parseFloat(this.value);if(this.value===''){clearValidation('cgpaMsg');setInputState(this,'');}else if(isNaN(v)||v<0||v>10){showValidation('cgpaMsg','CGPA must be between 0 and 10',true);setInputState(this,'invalid');}else{showValidation('cgpaMsg','Valid CGPA',false);setInputState(this,'valid');}checkStep1Complete();});
   })();
   
   function checkStep1Complete(){
     var u=document.getElementById('universityName').value.trim(),s=document.getElementById('studentId').value.trim(),r=document.getElementById('rollNumber').value.trim(),d=document.getElementById('department').value,y=document.getElementById('academicYear').value,c=document.getElementById('cgpa').value,cv=parseFloat(c);
     document.getElementById('nextBtn1').disabled=!(u&&s&&r&&d&&y&&c!==''&&!isNaN(cv)&&cv>=0&&cv<=10);
   }
   
   /* ============================================================
      PASSWORD
      ============================================================ */
   (function(){document.getElementById('password').addEventListener('input',function(){updatePasswordStrength(this.value);checkStep2Complete();});document.getElementById('confirmPassword').addEventListener('input',checkStep2Complete);})();
   
   function updatePasswordStrength(pw){var f=document.getElementById('strengthFill'),l=document.getElementById('strengthLabel'),n=pw.length;if(n===0){f.style.width='0%';l.textContent='';return;}var c,t,w;if(n===1){c='#FF2D55';t='Too Weak';w='15%';}else if(n<=3){c='#FF6B6B';t='Weak';w='30%';}else if(n<=5){c='#FFD166';t='Moderate';w='55%';}else if(n<=6){c='#06D6A0';t='Strong';w='78%';}else{c='#00F5D4';t='Too Strong';w='100%';}f.style.width=w;f.style.background=c;l.style.color=c;l.textContent=t;}
   
   function checkStep2Complete(){var pw=document.getElementById('password').value,cpw=document.getElementById('confirmPassword').value;if(pw.length>0&&cpw.length>0&&pw===cpw){showValidation('confirmPasswordMsg','Passwords match',false);setInputState(document.getElementById('confirmPassword'),'valid');document.getElementById('nextBtn2').disabled=false;}else if(cpw.length>0&&pw!==cpw){showValidation('confirmPasswordMsg','Passwords do not match',true);setInputState(document.getElementById('confirmPassword'),'invalid');document.getElementById('nextBtn2').disabled=true;}else{clearValidation('confirmPasswordMsg');setInputState(document.getElementById('confirmPassword'),'');document.getElementById('nextBtn2').disabled=true;}}
   
   /* ============================================================
      QUIZ
      ============================================================ */
   function renderQuizQuestion(){
     if(quizCurrentIndex>=quizQuestions.length){renderQuizComplete();return;}
     quizAnswered=false;var q=quizQuestions[quizCurrentIndex],c=document.getElementById('quizContainer');
     document.getElementById('quizCurrentQ').textContent=quizCurrentIndex+1;
     document.getElementById('quizTotalQ').textContent=quizQuestions.length;
     document.getElementById('quizProgressFill').style.width=(quizCurrentIndex/quizQuestions.length*100)+'%';
     var h='<div class="quiz-question" style="animation:panelIn 0.4s ease"><div class="q-number">Question '+(quizCurrentIndex+1)+'</div><div class="q-text">'+q.question+'</div></div><div class="quiz-options">';
     q.options.forEach(function(o,i){h+='<div class="quiz-option" data-index="'+i+'" onclick="selectQuizAnswer('+i+')" style="animation:panelIn 0.4s ease '+(i*0.08)+'s both">'+o+'</div>';});
     c.innerHTML=h+'</div>';
   }
   
   function selectQuizAnswer(si){
     if(quizAnswered)return;quizAnswered=true;
     var q=quizQuestions[quizCurrentIndex],opts=document.querySelectorAll('.quiz-option');
     opts.forEach(function(o,i){o.classList.add('disabled');if(i===q.correct)o.classList.add('correct');if(i===si&&si!==q.correct)o.classList.add('wrong');});
     if(si===q.correct){quizScore++;document.getElementById('quizLiveScore').textContent=quizScore;}
     setTimeout(function(){quizCurrentIndex++;renderQuizQuestion();},1200);
   }
   
   function renderQuizComplete(){
     document.getElementById('quizContainer').innerHTML='<div class="quiz-score-display"><div class="score-circle"><span class="score-num">'+quizScore+'</span></div><div class="score-label">out of '+quizQuestions.length+' correct</div></div>';
     document.getElementById('quizProgressFill').style.width='100%';
     document.getElementById('quizCurrentQ').textContent=quizQuestions.length;
     document.getElementById('nextBtn3').disabled=false;
   }
   
   /* ============================================================
      ID CARD POPULATION
      ============================================================ */
   function populateIdCard(){
     document.getElementById('cardUniversity').textContent=formData.universityName||'Greenfield University';
     var words=(formData.universityName||'Greenfield University').toUpperCase().split(/\s+/);
     document.getElementById('cardMonogram').textContent=words.map(function(w){return w.charAt(0);}).join('').substring(0,3);
     document.getElementById('cardName').textContent=formData.fullName.toUpperCase();
     document.getElementById('cardAge').textContent=formData.age||'—';
     document.getElementById('cardStudentId').textContent=formData.studentId;
     document.getElementById('cardDepartment').textContent=formData.department;
     document.getElementById('cardYear').textContent=formData.academicYear;
     document.getElementById('cardRoll').textContent=formData.rollNumber;
     document.getElementById('cardCgpa').textContent=formData.cgpa;
     document.getElementById('cardBlood').textContent=formData.bloodGroup;
     document.getElementById('cardPhone').textContent=formData.phone;
     document.getElementById('cardIdNum').textContent='ID: '+formData.studentId;
   
     var now=new Date(),months=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
     document.getElementById('cardDate').textContent='Issued: '+now.getDate()+' '+months[now.getMonth()]+' '+now.getFullYear();
     document.getElementById('summaryQuizScore').textContent=quizScore;
   
     var avatarImg=document.getElementById('cardAvatar'),fallback=document.getElementById('cardAvatarFallback');
     avatarImg.src=profilePhotoDataURL||FALLBACK_PHOTO;
     avatarImg.style.display='block';
     fallback.style.display='none';
   
     lucide.createIcons();
   }
   
   /* ============================================================
      PRINT — only the ID card
      ============================================================ */
      function printIdCard() {
        var wrapper = document.getElementById('idCardPrintWrapper');
        var parent = wrapper.parentNode;
        document.body.appendChild(wrapper);
        window.print();
        parent.appendChild(wrapper);
    }
   /* ============================================================
      INIT
      ============================================================ */
   updateProgress();