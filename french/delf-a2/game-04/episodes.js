'use strict';

(() => {
  const tr = (vi, en) => ({ vi, en });
  const question = (promptVi, promptEn, optionsVi, optionsEn, answer, hintVi, hintEn, explanationVi, explanationEn) => ({
    prompt: tr(promptVi, promptEn),
    options: { vi: optionsVi, en: optionsEn },
    answer,
    hint: tr(hintVi, hintEn),
    explanation: tr(explanationVi, explanationEn)
  });

  const episodes = [
    {
      title: tr('Chặng 1 · Lên kế hoạch chuyến đi', 'Stage 1 · Planning the trip'),
      story: tr(
        'Camille, người bạn đã có bằng lái, sẽ lái xe đến Saint-Aubin để dự sinh nhật bà ngoại. Bạn đi cùng với vai trò hành khách kiêm hoa tiêu. Hãy đọc lịch trình và giúp Camille chuẩn bị.',
        'Camille, your licensed-driver friend, is driving to Saint-Aubin for her grandmother’s birthday. You are travelling as a passenger and helping with directions. Read the itinerary and help Camille get ready.'
      ),
      readingTitle: tr('Tin nhắn về lịch trình', 'A message with the itinerary'),
      readingIntro: tr('Tìm điểm hẹn, giờ nghỉ và giờ dự kiến đến nơi.', 'Find the meeting place, rest-stop time, and expected arrival.'),
      sources: [{
        label: tr('Kế hoạch của Camille', 'Camille’s plan'),
        paragraphs: [
          'SAMEDI — Départ à 8 h 30 du parking du Centre.',
          'Nous prenons la route des Pins. Pause à l’aire de repos de Valmont à 10 h. Arrivée prévue à Saint-Aubin vers 11 h 30. Je conduis ; tu peux regarder la carte.'
        ]
      }],
      vocabulary: [
        ['un trajet', 'chuyến đi / quãng đường', 'a trip / journey'],
        ['un départ', 'giờ khởi hành', 'a departure'],
        ['une aire de repos', 'trạm dừng nghỉ', 'a rest stop'],
        ['prévu', 'dự kiến', 'planned / expected'],
        ['regarder la carte', 'xem bản đồ', 'to look at the map']
      ],
      questions: [
        question('Hai bạn hẹn gặp ở đâu?', 'Where are you meeting?', ['Ở bãi đỗ xe Centre.', 'Ở trạm nghỉ Valmont.', 'Ở nhà bà ngoại.'], ['At the Centre car park.', 'At the Valmont rest stop.', 'At her grandmother’s house.'], 0, 'Tìm câu bắt đầu bằng “Départ à”.', 'Find the sentence beginning “Départ à”.', 'Camille khởi hành từ bãi đỗ xe Centre.', 'Camille is leaving from the Centre car park.'),
        question('Chuyến nghỉ đầu tiên dự kiến lúc mấy giờ?', 'What time is the planned first rest stop?', ['9 giờ.', '10 giờ.', '11 giờ 30.'], ['9:00.', '10:00.', '11:30.'], 1, 'Tìm từ “Pause”.', 'Look for the word “Pause”.', 'Lịch trình ghi nghỉ ở Valmont lúc 10 giờ.', 'The itinerary says to stop at Valmont at 10:00.'),
        question('Hai bạn dự kiến đến Saint-Aubin khi nào?', 'When do you expect to reach Saint-Aubin?', ['Khoảng 8 giờ 30.', 'Khoảng 10 giờ.', 'Khoảng 11 giờ 30.'], ['Around 8:30.', 'Around 10:00.', 'Around 11:30.'], 2, 'Tìm câu có “Arrivée prévue”.', 'Find the sentence with “Arrivée prévue”.', 'Giờ đến dự kiến là khoảng 11 giờ 30.', 'The expected arrival time is around 11:30.')
      ],
      writing: {
        title: tr('Trả lời tin nhắn của Camille', 'Reply to Camille’s message'),
        prompt: tr('Viết khoảng 25–35 từ cho Camille. Xác nhận bạn sẽ có mặt ở bãi đỗ xe Centre thứ Bảy lúc 8 giờ 30, nói rằng bạn sẽ xem bản đồ và hỏi có cần mang đồ ăn nhẹ không.', 'Write about 25–35 words to Camille. Confirm you will meet at the Centre car park on Saturday at 8:30, say you will check the map, and ask whether you should bring snacks.'),
        phrases: [
          ['Je serai au parking à…', 'Mình sẽ có mặt ở bãi đỗ xe lúc…', 'I will be at the car park at…'],
          ['Je peux regarder la carte.', 'Mình có thể xem bản đồ.', 'I can look at the map.'],
          ['Est-ce que je dois apporter… ?', 'Mình có cần mang… không?', 'Should I bring…?']
        ],
        checklist: [
          tr('Mình đã xác nhận thứ Bảy lúc 8 giờ 30.', 'I confirmed Saturday at 8:30.'),
          tr('Mình đã nhắc đến việc xem bản đồ.', 'I mentioned checking the map.'),
          tr('Mình đã hỏi về đồ ăn nhẹ.', 'I asked about snacks.')
        ],
        sample: 'Salut Camille ! Je serai au parking du Centre samedi à 8 h 30. Je peux regarder la carte pendant le trajet. Est-ce que je dois apporter des sandwichs ou des fruits ? À samedi ! Linh',
        end: tr('Trước khi khởi hành, Camille thấy thông báo đường đang sửa. Bạn giúp cô ấy tìm tuyến đường thay thế.', 'Before leaving, Camille notices a roadworks notice. You help her find the alternative route.')
      }
    },
    {
      title: tr('Chặng 2 · Tuyến đường thay thế', 'Stage 2 · The alternative route'),
      story: tr(
        'Đại lộ gần ga bị đóng cửa vào buổi sáng. Camille dừng xe ở nơi an toàn để đọc thông báo và xem bản đồ. Hãy tìm đoạn đường đóng và tuyến thay thế trước khi hai bạn tiếp tục.',
        'The avenue near the station is closed in the morning. Camille stops in a safe place to read the notice and check the map. Find the closed road and the detour before you continue.'
      ),
      readingTitle: tr('Thông báo công trình và tin nhắn', 'A roadworks notice and a message'),
      readingIntro: tr('Đối chiếu thời gian đóng đường với tuyến được gợi ý.', 'Compare the road-closure time with the suggested route.'),
      sources: [
        {
          label: tr('Thông báo của thành phố', 'City notice'),
          paragraphs: [
            'TRAVAUX AVENUE DE LA GARE — Rue fermée samedi de 8 h à 12 h.',
            'Déviation par l’avenue du Parc. Suivez les panneaux jaunes et ralentissez près du chantier.'
          ]
        },
        {
          label: tr('Tin nhắn của Camille', 'Camille’s message'),
          paragraphs: ['Le GPS propose l’avenue de la Gare, mais elle est fermée. Nous allons suivre la déviation par l’avenue du Parc.']
        }
      ],
      vocabulary: [
        ['des travaux', 'công trình sửa chữa', 'roadworks'],
        ['une rue fermée', 'đường bị đóng', 'a closed street'],
        ['une déviation', 'đường đi vòng', 'a detour'],
        ['un panneau', 'biển báo', 'a sign'],
        ['ralentir', 'đi chậm lại', 'to slow down']
      ],
      questions: [
        question('Đường nào bị đóng vào sáng thứ Bảy?', 'Which road is closed on Saturday morning?', ['Đại lộ de la Gare.', 'Đại lộ du Parc.', 'Đường des Pins.'], ['Avenue de la Gare.', 'Avenue du Parc.', 'Route des Pins.'], 0, 'Đọc dòng bắt đầu “TRAVAUX”.', 'Read the line beginning “TRAVAUX”.', 'Thông báo nói Avenue de la Gare bị đóng.', 'The notice says Avenue de la Gare is closed.'),
        question('Tuyến đường thay thế đi qua đâu?', 'Which road is the suggested detour?', ['Đại lộ du Parc.', 'Đường đến nhà ga.', 'Đường des Lilas.'], ['Avenue du Parc.', 'The road to the station.', 'Rue des Lilas.'], 0, 'Tìm từ “Déviation”.', 'Find the word “Déviation”.', 'Thông báo gợi ý đi vòng qua Avenue du Parc.', 'The notice suggests a detour via Avenue du Parc.'),
        question('Thông báo khuyên làm gì gần công trình?', 'What does the notice advise near the roadworks?', ['Đi chậm lại.', 'Dừng xe giữa đường.', 'Đi theo đường đóng.'], ['Slow down.', 'Stop in the middle of the road.', 'Use the closed road.'], 0, 'Tìm động từ sau “et”.', 'Find the verb after “et”.', 'Thông báo viết “ralentissez près du chantier”.', 'The notice says “ralentissez près du chantier” (slow down near the roadworks).')
      ],
      writing: {
        title: tr('Báo tin cho bà Claire', 'Update Grandma Claire'),
        prompt: tr('Viết khoảng 30–40 từ cho bà Claire. Nói rằng đại lộ de la Gare đóng đến trưa, Camille sẽ đi đường vòng qua đại lộ du Parc và hai bạn có thể đến muộn khoảng 20 phút. Hỏi bà có thể đợi không.', 'Write about 30–40 words to Grandma Claire. Say avenue de la Gare is closed until noon, Camille will take the detour via avenue du Parc, and you may be about 20 minutes late. Ask whether she can wait.'),
        phrases: [
          ['La route est fermée.', 'Đường đang bị đóng.', 'The road is closed.'],
          ['Nous allons prendre une déviation.', 'Chúng mình sẽ đi đường vòng.', 'We are going to take a detour.'],
          ['Nous arriverons avec… minutes de retard.', 'Chúng mình sẽ đến muộn… phút.', 'We will arrive … minutes late.']
        ],
        checklist: [
          tr('Mình đã nói đường nào bị đóng.', 'I said which road is closed.'),
          tr('Mình đã nêu tuyến đường thay thế.', 'I included the alternative route.'),
          tr('Mình đã báo giờ đến có thể bị trễ.', 'I explained the possible delay.')
        ],
        sample: 'Bonjour Mamie ! L’avenue de la Gare est fermée jusqu’à midi. Camille va prendre la déviation par l’avenue du Parc. Nous aurons peut-être vingt minutes de retard. Est-ce que tu peux nous attendre ? Nous t’appellerons à la prochaine aire de repos. À bientôt !',
        end: tr('Hai bạn đi theo biển báo màu vàng. Ở trạm nghỉ, bạn đọc được thông tin giao thông mới.', 'You follow the yellow signs. At the rest stop, you find an updated traffic report.')
      }
    },
    {
      title: tr('Chặng 3 · Tin giao thông trên đường', 'Stage 3 · A traffic update'),
      story: tr(
        'Trên tuyến D12 có một đoạn xe chạy chậm. Camille đưa xe vào trạm nghỉ để xem thông tin và báo cho bà Claire khi xe đã dừng. Hãy đọc bản tin giao thông và bảng dịch vụ.',
        'Traffic is slow on part of the D12. Camille pulls into a rest stop to check the update and message Grandma Claire once the car is parked. Read the traffic report and service board.'
      ),
      readingTitle: tr('Bản tin giao thông và bảng trạm nghỉ', 'A traffic report and rest-stop board'),
      readingIntro: tr('Tìm thời gian chậm trễ và dịch vụ có ở trạm nghỉ.', 'Find the expected delay and the services available at the rest stop.'),
      sources: [
        {
          label: tr('Bản tin lúc 10 giờ', '10:00 traffic update'),
          paragraphs: [
            'INFO TRAFIC — D12 : circulation ralentie entre Valmont et Saint-Aubin.',
            'Retard estimé : 20 minutes. Évitez le téléphone en conduisant ; arrêtez-vous dans un lieu sûr pour lire les messages.'
          ]
        },
        {
          label: tr('Trạm nghỉ des Pins', 'Aire des Pins rest stop'),
          paragraphs: [
            'Toilettes ouvertes 24 h/24. Café ouvert de 7 h à 18 h.',
            'Parking des voitures à droite. Merci de garder l’aire propre.'
          ]
        }
      ],
      vocabulary: [
        ['la circulation', 'giao thông', 'traffic'],
        ['ralenti(e)', 'chậm lại', 'slowed'],
        ['un retard', 'sự chậm trễ', 'a delay'],
        ['un parking', 'bãi đỗ xe', 'a car park'],
        ['garder propre', 'giữ sạch', 'to keep clean']
      ],
      questions: [
        question('Giao thông chậm ở đoạn nào?', 'Where is traffic slow?', ['Trên D12 giữa Valmont và Saint-Aubin.', 'Trên đường des Lilas.', 'Ở bãi đỗ xe Centre.'], ['On the D12 between Valmont and Saint-Aubin.', 'On rue des Lilas.', 'At the Centre car park.'], 0, 'Tìm dòng có “circulation ralentie”.', 'Find the line with “circulation ralentie”.', 'Bản tin nói xe chạy chậm trên D12 giữa hai nơi.', 'The report says traffic is slow on the D12 between the two towns.'),
        question('Thời gian chậm trễ dự kiến là bao lâu?', 'How long is the estimated delay?', ['10 phút.', '20 phút.', 'Một giờ.'], ['10 minutes.', '20 minutes.', 'One hour.'], 1, 'Tìm dòng có “Retard estimé”.', 'Find the line with “Retard estimé”.', 'Thời gian chậm trễ là 20 phút.', 'The estimated delay is 20 minutes.'),
        question('Quán cà phê ở trạm nghỉ mở đến mấy giờ?', 'Until what time is the rest-stop café open?', ['15 giờ.', '17 giờ.', '18 giờ.'], ['15:00.', '17:00.', '18:00.'], 2, 'Đọc giờ ở dòng “Café ouvert”.', 'Read the time on the “Café ouvert” line.', 'Quán cà phê mở từ 7 đến 18 giờ.', 'The café is open from 7:00 to 18:00.')
      ],
      writing: {
        title: tr('Nhắn tin khi đã dừng xe', 'Send a message while stopped'),
        prompt: tr('Viết khoảng 30–40 từ cho bà Claire khi xe đã đỗ ở trạm nghỉ. Báo rằng giao thông trên D12 chậm và hai bạn trễ 20 phút. Nói rằng Camille đang nghỉ ở trạm des Pins và hỏi bà có muốn hai bạn mua gì không.', 'Write about 30–40 words to Grandma Claire while the car is parked at the rest stop. Tell her traffic on the D12 is slow and you are delayed by 20 minutes. Say Camille is taking a break at aire des Pins and ask if she wants you to buy anything.'),
        phrases: [
          ['Nous sommes à l’arrêt.', 'Chúng mình đang dừng xe.', 'We are stopped.'],
          ['La circulation est lente.', 'Giao thông đang chậm.', 'Traffic is slow.'],
          ['Est-ce que tu veux que nous prenions… ?', 'Bà có muốn chúng cháu mua… không?', 'Would you like us to get…?']
        ],
        checklist: [
          tr('Mình đã báo đang dừng tại trạm nghỉ.', 'I said we are stopped at the rest area.'),
          tr('Mình đã ghi tuyến D12 và thời gian trễ.', 'I included the D12 and the delay.'),
          tr('Mình đã hỏi bà Claire có cần mua gì không.', 'I asked whether Grandma Claire needs anything.')
        ],
        sample: 'Bonjour Mamie ! Nous sommes arrêtés à l’aire des Pins. La circulation est lente sur la D12 et nous aurons vingt minutes de retard. Camille prend un café et nous regardons le panneau avant de repartir. Est-ce que tu veux que nous achetions du pain ou des fruits ? Nous t’écrivons quand nous arrivons près de Saint-Aubin. À tout à l’heure !',
        end: tr('Giao thông đã thông thoáng hơn. Bà Claire gửi vị trí bãi đỗ xe gần nhà để hai bạn tìm đường đến nơi.', 'Traffic has cleared. Grandma Claire sends the location of a car park near her house.')
      }
    },
    {
      title: tr('Chặng 4 · Tìm chỗ đỗ xe', 'Stage 4 · Finding a place to park'),
      story: tr(
        'Camille và bạn đã đến Saint-Aubin. Bà Claire gửi hướng dẫn về bãi đỗ xe và lối vào nhà văn hóa, nơi gia đình đang chờ mừng sinh nhật. Hãy đọc thông báo để tìm chỗ đỗ phù hợp.',
        'You and Camille have reached Saint-Aubin. Grandma Claire sends parking directions to the community hall, where the family is waiting for her birthday. Read the notice to find a suitable place to park.'
      ),
      readingTitle: tr('Thông báo bãi đỗ xe và tin nhắn của bà', 'A car-park notice and Grandma’s message'),
      readingIntro: tr('Tìm thời gian đỗ miễn phí và khoảng cách đi bộ đến nhà văn hóa.', 'Find the free-parking time limit and the walk to the community hall.'),
      sources: [
        {
          label: tr('Bãi đỗ Marché', 'Marché car park'),
          paragraphs: [
            'PARKING DU MARCHÉ — Gratuit le samedi, de 8 h à 13 h.',
            'La maison des associations est à cinq minutes à pied. Places accessibles près de l’entrée.'
          ]
        },
        {
          label: tr('Tin nhắn của bà Claire', 'Grandma Claire’s message'),
          paragraphs: ['La fête est dans la grande salle. Le parking du Marché est derrière la mairie, rue du Moulin.']
        }
      ],
      vocabulary: [
        ['se garer', 'đỗ xe', 'to park'],
        ['gratuit', 'miễn phí', 'free'],
        ['à pied', 'đi bộ', 'on foot'],
        ['accessible', 'dễ tiếp cận', 'accessible'],
        ['derrière', 'phía sau', 'behind']
      ],
      questions: [
        question('Bãi đỗ xe miễn phí vào lúc nào?', 'When is the car park free?', ['Thứ Bảy từ 8 đến 13 giờ.', 'Chủ Nhật cả ngày.', 'Thứ Hai từ 13 đến 18 giờ.'], ['Saturday from 8:00 to 13:00.', 'All day Sunday.', 'Monday from 13:00 to 18:00.'], 0, 'Tìm dòng có “Gratuit”.', 'Find the line with “Gratuit”.', 'Bãi đỗ miễn phí thứ Bảy từ 8 đến 13 giờ.', 'The car park is free on Saturday from 8:00 to 13:00.'),
        question('Đi bộ từ bãi đỗ đến nhà văn hóa mất bao lâu?', 'How long is the walk from the car park to the community hall?', ['Hai phút.', 'Năm phút.', 'Mười lăm phút.'], ['Two minutes.', 'Five minutes.', 'Fifteen minutes.'], 1, 'Tìm câu “La maison des associations”.', 'Find the sentence “La maison des associations”.', 'Nhà văn hóa cách bãi đỗ năm phút đi bộ.', 'The community hall is a five-minute walk from the car park.'),
        question('Bãi đỗ xe nằm ở đâu so với tòa thị chính?', 'Where is the car park in relation to the town hall?', ['Phía sau tòa thị chính.', 'Đối diện nhà ga.', 'Bên trong nhà văn hóa.'], ['Behind the town hall.', 'Opposite the train station.', 'Inside the community hall.'], 0, 'Tìm từ chỉ vị trí ở câu cuối.', 'Find the location word in the last sentence.', 'Tin nhắn nói bãi đỗ ở phía sau tòa thị chính.', 'The message says the car park is behind the town hall.')
      ],
      writing: {
        title: tr('Mời bạn đến chuyến đi tiếp theo', 'Invite a friend on the next trip'),
        prompt: tr('Viết khoảng 35–45 từ cho một người bạn. Kể rằng Camille lái xe an toàn đến Saint-Aubin, hai bạn gặp đường vòng và giao thông chậm, rồi đỗ ở bãi Marché. Mời bạn ấy đi cùng chuyến sau và nêu một lý do bạn thích đi cùng nhau.', 'Write about 35–45 words to a friend. Tell them Camille drove safely to Saint-Aubin, you found a detour and slow traffic, then parked at the Marché car park. Invite them on the next trip and give one reason you enjoy travelling together.'),
        phrases: [
          ['Nous sommes arrivés à…', 'Chúng mình đã đến…', 'We arrived at…'],
          ['Nous avons pris une déviation.', 'Chúng mình đã đi đường vòng.', 'We took a detour.'],
          ['Tu veux venir avec nous la prochaine fois ?', 'Lần sau bạn đi cùng chúng mình nhé?', 'Would you like to come with us next time?']
        ],
        checklist: [
          tr('Mình đã kể về chuyến đi và nơi đỗ xe.', 'I described the trip and where we parked.'),
          tr('Mình đã mời bạn cho chuyến đi sau.', 'I invited my friend on the next trip.'),
          tr('Mình đã nêu lý do thích đi cùng nhau.', 'I gave a reason for enjoying the trip together.')
        ],
        sample: 'Salut Hugo ! Camille et moi sommes arrivés à Saint-Aubin samedi. Nous avons pris une déviation parce que l’avenue de la Gare était fermée. La circulation était lente sur la D12, alors nous nous sommes arrêtés à une aire de repos. Ensuite, nous avons garé la voiture au parking du Marché et marché cinq minutes jusqu’à la maison des associations. La fête de Mamie était très agréable. Tu veux venir avec nous la prochaine fois ? Le trajet est plus sympa à plusieurs !',
        end: tr('Bạn đã tìm được đường đến bữa tiệc. Camille cảm ơn bạn đã giúp đọc bản đồ và thông tin giao thông!', 'You found your way to the party. Camille thanks you for helping with the map and traffic information!')
      }
    }
  ];

  const review = {
    readingIntro: tr('Bốn văn bản ngắn ôn lại thông báo giao thông, lịch trình, đi chung xe và thông tin đỗ xe.', 'Four short texts review traffic notices, itineraries, carpooling, and parking information.'),
    exercises: [
      {
        title: tr('Ôn đọc 1 · Thông báo đường đóng', 'Reading review 1 · A road-closure notice'),
        sources: [{
          label: tr('Thông báo ở quảng trường', 'Notice at the square'),
          paragraphs: ['ROUTE BARRÉE — Rue du Moulin fermée dimanche de 9 h à 12 h.', 'Accès au marché par la rue de l’Église. Parking visiteurs derrière la bibliothèque.']
        }],
        vocabulary: [['barré(e)', 'bị chặn / đóng', 'closed'], ['un accès', 'lối vào', 'access'], ['un visiteur', 'khách tham quan', 'a visitor']],
        questions: [
          question('Đường nào đóng vào Chủ Nhật?', 'Which road is closed on Sunday?', ['Rue du Moulin.', 'Rue de l’Église.', 'Rue des Pins.'], ['Rue du Moulin.', 'Rue de l’Église.', 'Rue des Pins.'], 0, 'Tìm dòng có “ROUTE BARRÉE”.', 'Find the line with “ROUTE BARRÉE”.', 'Thông báo nói rue du Moulin bị đóng.', 'The notice says rue du Moulin is closed.'),
          question('Khách có thể đỗ xe ở đâu?', 'Where can visitors park?', ['Phía sau thư viện.', 'Trước nhà ga.', 'Bên cạnh bưu điện.'], ['Behind the library.', 'In front of the station.', 'Beside the post office.'], 0, 'Tìm cụm “Parking visiteurs”.', 'Find the phrase “Parking visiteurs”.', 'Bãi đỗ khách ở phía sau thư viện.', 'The visitor car park is behind the library.')
        ]
      },
      {
        title: tr('Ôn đọc 2 · Kế hoạch đi chung xe', 'Reading review 2 · A carpool plan'),
        sources: [{
          label: tr('Tin nhắn của Léa', 'Léa’s message'),
          paragraphs: ['Je vais au marché de Montclair samedi. Je peux prendre deux passagers.', 'Départ à 9 h devant la poste. Retour vers 13 h. Partage des frais d’essence : 4 € par personne.']
        }],
        vocabulary: [['un passager', 'hành khách', 'a passenger'], ['un retour', 'lượt về', 'a return trip'], ['les frais', 'chi phí', 'costs']],
        questions: [
          question('Léa có thể chở bao nhiêu hành khách?', 'How many passengers can Léa take?', ['Một người.', 'Hai người.', 'Bốn người.'], ['One.', 'Two.', 'Four.'], 1, 'Tìm cụm “deux passagers”.', 'Find the phrase “deux passagers”.', 'Léa có thể chở hai hành khách.', 'Léa can take two passengers.'),
          question('Mỗi người trả bao nhiêu tiền xăng?', 'How much does each person pay for fuel?', ['2 euro.', '4 euro.', '9 euro.'], ['€2.', '€4.', '€9.'], 1, 'Tìm dòng có “Partage des frais”.', 'Find the line with “Partage des frais”.', 'Chi phí chia sẻ là 4 euro mỗi người.', 'The shared cost is €4 per person.')
        ]
      },
      {
        title: tr('Ôn đọc 3 · Dự báo thời tiết trên đường', 'Reading review 3 · Weather on the road'),
        sources: [{
          label: tr('Bản tin sáng', 'Morning forecast'),
          paragraphs: ['SAMEDI — Pluie forte entre 11 h et 14 h dans la région de Valmont.', 'Visibilité réduite sur la route. Consultez les informations avant le départ et prévoyez plus de temps.']
        }],
        vocabulary: [['une pluie forte', 'mưa to', 'heavy rain'], ['la visibilité', 'tầm nhìn', 'visibility'], ['prévoir', 'dự tính / chuẩn bị', 'to plan']],
        questions: [
          question('Khi nào dự báo có mưa to?', 'When is heavy rain expected?', ['Từ 8 đến 10 giờ.', 'Từ 11 đến 14 giờ.', 'Sau 18 giờ.'], ['From 8:00 to 10:00.', 'From 11:00 to 14:00.', 'After 18:00.'], 1, 'Tìm dòng bắt đầu bằng “Pluie forte”.', 'Find the line beginning “Pluie forte”.', 'Bản tin dự báo mưa to từ 11 đến 14 giờ.', 'The forecast says heavy rain from 11:00 to 14:00.'),
          question('Bản tin khuyên làm gì trước khi đi?', 'What does the notice advise before leaving?', ['Xem thông tin và dự trù thêm thời gian.', 'Đi nhanh hơn bình thường.', 'Đỗ xe trên đường.'], ['Check the information and allow extra time.', 'Drive faster than usual.', 'Park on the road.'], 0, 'Đọc câu cuối của bản tin.', 'Read the last sentence of the notice.', 'Bản tin khuyên xem thông tin và dự tính thêm thời gian.', 'The notice advises checking updates and allowing more time.')
        ]
      },
      {
        title: tr('Ôn đọc 4 · Hướng dẫn bãi đỗ', 'Reading review 4 · Car-park information'),
        sources: [{
          label: tr('Bãi đỗ La Prairie', 'La Prairie car park'),
          paragraphs: ['PARKING LA PRAIRIE — Entrée rue de la Poste. Ouvert 24 h/24.', 'Tarif : 1 € par heure. La première demi-heure est gratuite. Paiement à la borne avant de sortir.']
        }],
        vocabulary: [['une entrée', 'lối vào', 'an entrance'], ['un tarif', 'mức phí', 'a rate'], ['une borne', 'máy thanh toán', 'a payment machine']],
        questions: [
          question('Lối vào bãi đỗ nằm ở đường nào?', 'Which street is the car-park entrance on?', ['Rue de la Poste.', 'Rue du Moulin.', 'Avenue du Parc.'], ['Rue de la Poste.', 'Rue du Moulin.', 'Avenue du Parc.'], 0, 'Tìm từ “Entrée”.', 'Find the word “Entrée”.', 'Lối vào ở rue de la Poste.', 'The entrance is on rue de la Poste.'),
          question('Thời gian nào được miễn phí?', 'How much parking time is free?', ['15 phút đầu.', 'Nửa giờ đầu.', 'Một giờ đầu.'], ['The first 15 minutes.', 'The first half-hour.', 'The first hour.'], 1, 'Tìm câu “La première… est gratuite”.', 'Find the sentence “La première… est gratuite”.', 'Nửa giờ đầu tiên được miễn phí.', 'The first half-hour is free.')
        ]
      }
    ],
    writingTasks: [
      {
        title: tr('Ôn viết 1 · Kể về chuyến đi', 'Writing review 1 · Describe the trip'),
        prompt: tr('Viết ít nhất 60 từ cho diễn đàn lớp. Kể chuyến đi đến Saint-Aubin với Camille: khởi hành lúc 8 giờ 30, gặp đường đóng và đi đường vòng, nghỉ ở trạm des Pins vì giao thông chậm, rồi đỗ ở bãi Marché. Nêu điều bạn thích và lý do.', 'Write at least 60 words for a class forum. Describe your trip to Saint-Aubin with Camille: you left at 8:30, found a road closure and took a detour, stopped at aire des Pins because traffic was slow, then parked at the Marché car park. Say what you enjoyed and why.'),
        checklist: [
          tr('Mình đã kể các chặng theo trình tự.', 'I described the stages in order.'),
          tr('Mình đã nhắc đường vòng, giao thông hoặc trạm nghỉ.', 'I mentioned the detour, traffic, or rest stop.'),
          tr('Bài viết có ít nhất 60 từ và nêu cảm nhận.', 'The response has at least 60 words and includes an opinion.')
        ],
        phrases: [['D’abord… ensuite…', 'Đầu tiên… tiếp theo…', 'First… then…'], ['Nous avons dû…', 'Chúng mình đã phải…', 'We had to…'], ['J’ai aimé ce trajet parce que…', 'Mình thích chuyến đi vì…', 'I enjoyed the trip because…']],
        sample: 'Samedi, j’ai fait le trajet jusqu’à Saint-Aubin avec mon amie Camille. Nous avons quitté le parking du Centre à 8 h 30. Près de la gare, une rue était fermée à cause des travaux, alors Camille a suivi la déviation. La circulation était lente sur la D12. Nous avons fait une pause à l’aire des Pins et j’ai lu le panneau pendant que la voiture était garée. Ensuite, nous avons trouvé le parking du Marché et marché jusqu’à la maison des associations. J’ai aimé ce trajet parce que nous avons bien préparé la route ensemble.'
      },
      {
        title: tr('Ôn viết 2 · Lên kế hoạch đi chung xe', 'Writing review 2 · Plan a carpool'),
        prompt: tr('Viết ít nhất 60 từ cho bạn Léa. Cảm ơn lời mời đi chợ Montclair vào thứ Bảy. Bạn có thể khởi hành lúc 9 giờ trước bưu điện và chia 4 euro tiền xăng. Hỏi còn chỗ cho hành khách thứ hai không, đề xuất mang đồ ăn trưa và nói bạn có thể giúp xem bản đồ.', 'Write at least 60 words to your friend Léa. Thank her for inviting you to the Montclair market on Saturday. You can leave at 9:00 in front of the post office and share €4 fuel costs. Ask if there is room for a second passenger, suggest bringing lunch, and offer to help read the map.'),
        checklist: [
          tr('Mình đã cảm ơn và xác nhận kế hoạch.', 'I thanked Léa and confirmed the plan.'),
          tr('Mình đã hỏi về chỗ ngồi và chi phí.', 'I asked about a seat and the cost.'),
          tr('Mình đã đề xuất mang đồ ăn hoặc giúp xem bản đồ.', 'I offered to bring lunch or help with the map.')
        ],
        phrases: [['Merci pour ta proposition.', 'Cảm ơn lời đề nghị của bạn.', 'Thanks for your offer.'], ['Est-ce qu’il reste une place ?', 'Còn chỗ không?', 'Is there a seat left?'], ['Je peux m’occuper de…', 'Mình có thể phụ trách…', 'I can take care of…']],
        sample: 'Salut Léa ! Merci pour ta proposition de covoiturage au marché de Montclair samedi. Je peux être devant la poste à 9 h et partager les frais d’essence. Est-ce qu’il reste une place pour une deuxième personne ? Je peux apporter des sandwichs pour le déjeuner. Je peux aussi regarder la carte pendant le trajet, puisque je serai passager. Dis-moi si tu préfères partir un peu plus tard. J’ai hâte de découvrir le marché avec vous !'
      }
    ]
  };

  window.DELF_A2_GAME_04 = { episodes, review };
})();
