전화번호부 과제 정리

[실행]
VS Code에서 phonebook_list.html 을 Live Server로 실행
(그냥 더블클릭해서 열면 phonebook.json을 못 읽어온다. XMLHttpRequest는 서버로 열어야 됨)

[파일]
phonebook_list.html   : 목록 (json 읽어서 반복문으로 출력)
phonebook_add.html    : 추가 화면
phonebook_detail.html : 상세 (주소의 전달값 받아서 표시)
phonebook_edit.html   : 수정 화면 (전달값을 input의 value에 넣기)
phonebook_delete.html : 삭제 확인 화면
phonebook.json        : 데이터 (name, tel, email, address)
profile.svg           : 기본 프로필 이미지 (전원 같은 이미지 사용)

[페이지 이동 흐름]
list   --(줄 클릭, ?name=..&tel=..)--> detail
list   --(+ 버튼)--> add --(Save / Cancel)--> list
detail --(연필 버튼)--> edit --(Save / Cancel / <)--> detail
detail --(Delete 버튼)--> delete --(Delete)--> list
                                 --(Cancel)--> detail
detail --(<)--> list

[참고한 수업 코드]
phonebook/phonebooklist_for_json.html : json 수신 + for 반복 + 백쿼터 문자열
phonebook/phonebooklist_for_xml.html  : onclick 으로 데이터 전달
phonebook/phonebook_proc.html         : URL, URLSearchParams 로 전달값 받기
js/7.html    : input 은 value
html/12.html : position relative / absolute

[아직 못한 것]
- 지금은 화면 이동까지만. 추가/수정/삭제 실제 처리는 없음
- 검색창, A~Z, 전화, 문자 버튼은 모양만 있음
- 사진은 전부 같은 기본 이미지
