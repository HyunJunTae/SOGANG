scores = {}   # key : 점수(정수), value : 해당 점수의 학생 수

# 엔터키만 입력될 때까지 점수 입력 받기
while True:
    data = input("Enter score : ")

    # 공백이 입력된 경우 점수 입력 받기를 종료
    if data == "":
        break

    # 음수, 실수, 문자 등이 입력으로 들어온 경우는 오류 메세지 출력 후 생략
    if not data.isdigit():
        print("WARNING : Invalid score data")
        continue

    # 정상 데이터가 입력으로 들어온 경우 딕셔너리에 저장
    score = int(data)
    scores[score] = scores.get(score, 0) + 1



# 점수 별 학생 수 출력

# 만약 데이터가 없는 경우, 오류 메시지 출력
print("***** Scores of students ******")
if len(scores) == 0:
    print("WARNING : No data!")

# 데이터가 잘 들어있는 경우, 데이터 출력 후 명령어 입력 및 처리를 반복
else:
    for score, count in scores.items():
        print("Score", score, ":", count, "students")

    # 명령어 리스트 출력 후 명령어 반복 입력
    print()
    print("1: Get data")
    print("2: Delete data")
    print("3: End program")

    while True:
        print("*****************************************")
        command = input("Choose command number : ")

        # 1 : 점수를 입력 받아 해당 학생 수 출력
        if command == "1":
            data = input("Enter score to get number of student : ")

            # 1-1. 입력 이상한거 들어오면 예외 처리
            if not data.isdigit():
                print("WARNING : Invalid score to get data")

            # 1-2. 존재하지 않는 점수가 입력된 경우 예외 처리
            elif scores.get(int(data)) == None:
                print("WARNING : No exists score")

            # 1-3. 존재하는 점수가 입력된 경우 출력
            else:
                score = int(data)
                print("Score", score, ":", scores[score], "students")

        # 2 : 점수를 입력 받아 삭제 후 남은 점수 별 학생 수 출력
        elif command == "2":
            data = input("Enter score to delete : ")

            # 2-1. 입력 이상한거 들어오면 예외 처리
            if not data.isdigit():
                print("WARNING : Invalid score to delete data")

            # 2-2. 존재하지 않는 점수가 입력된 경우 예외 처리
            elif scores.get(int(data)) == None:
                print("WARNING : No exists score")

            # 2-3. 존재하는 점수가 입력된 경우 삭제
            else:
                score = int(data)
                count = scores.pop(score)
                print(count, "students with", score, "score were deleted")
                print("***** Scores of students ******")

                # 입력된 점수 삭제 후, 만약 딕셔너리가 빈 딕셔너리가 되었다면, No data 출력
                if len(scores) == 0:
                    print("WARNING : No data!")

                # 입력된 점수 삭제 후, 딕셔너리에 데이터가 들어있다면, 남은 데이터들을 출력
                else:
                    for score, count in scores.items():
                        print("Score", score, ":", count, "students")

        # 3 : 프로그램 중단
        elif command == "3":
            print("End program")
            break

        # 그 외 모든 입력은 예외 처리
        else:
            print("WARNING : Invalid command number")
