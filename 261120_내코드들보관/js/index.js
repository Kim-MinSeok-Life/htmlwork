        // querySelector는 아이디, 클래스, 태그를 선택할 수 있지만 처음 태그만 선택된다.
        /*
        li=document.querySelector("header li");
        console.log(li);
        */

        //querySelectorAll은 한개 이상의 모든 태그를 배열로 리턴하는 함수
        lis=document.querySelectorAll("header li");
        console.log(lis);
        lis.forEach(element => {
            console.log(element.textContent)
        });

        //이벤트 등록
        lis.forEach(element => {
            element.addEventListener("click", function(e){
                console.log(element.textContent);
                console.log(e.target.textContent);
                //내가 할 사항(
                // li를 클릭할 때 
                // -> textContent확인하고 
                // -> textContent값에 대한 페이지를 변수에 저장(홈이면 page="main.html")
                // -> ajax통신을 이용하여 page변수의 내용을 요청하고
                // -> responseText결과값을 main태그의 공간에 해당값을 삽입한다.
                // .) const main=document.getElementById("main") 
                // , main.innerHTML=responseText;
                //추후 확인사항) bootstrap cdn라이브러리를 index.html


                page="";
                if (element.textContent == "홈"){
                    page="main.html";
                } else if(element.textContent == "로그인") {
                    page="login.html";
                } else if(element.textContent == "게시판") {
                    page="board.html";
                } else if(element.textContent == "회원가입"){
                    page="member.html"
                }

                const xhttp = new XMLHttpRequest(); // 1. 통신객체 도구
                
                xhttp.open("get", "/js/"+page);   // 2. 도구 설정 - xhttp 안에 page에 들어있는 페이지를 넣기

                xhttp.send();                     // 3. 설정 완료 보내기

                xhttp.onreadystatechange=function(){ // 도착할 때 어떻게?
                    const main=document.getElementById("main"); // main 태그 정보를 id를 통해 가져옴.
                    main.innerHTML=xhttp.responseText;          // main 태그 내부에 xttp
                    // document.getElementById("main").innerHTML=xhttp.responseText; // 이것과 같은거임.
                }
                
                
            });
        }
    );
   
   
   function sendQuestion(){
        const result=document.getElementById("result");
        const question=document.getElementById("question");
        // <textarea> </textarea>는 태그가 열고 닫음에도 불구하고 value를 사용한다.
        if (question.value.trim() !==""){
            ///("내용이 있네요.");

            const body={"model": "k-exaone_v2.5",
            "messages": [{"role": "system","content":"당신은 간결하고 정확하게 답변하는 기술 어시스턴트입니다. 답변시 한글로 답변"},
            {"role": "user","content": `${question.value.trim()} ajax통신에 대해 설명해 주세요. 100자 이내 답변`}],
            "max_tokens": 2048, "temperature": 0.7};

        apikey="";
        xhttp = new XMLHttpRequest();
        xhttp.open("post","https://127.0.0.1:3000/api/chat", true); // proxy서버에 접속
        xhttp.setRequestHeader("Authorization", `Bearer ${apikey}`);
        xhttp.setRequestHeader("Content-Type", "application/json");
        xhttp.send(JSON.stringify(body));
        xhttp.onload=function(){
            obj=JSON.parse(xhttp.responseText); // parse함수는 객체로 변경해주는 역할을 하며 접근성의 편리가 있음.
            result.textContent=obj.choices[0]["message"]["content"].trim();

        }else{
            alert("내용이 없네요.");
            question.focus();
            return;
        }
    }