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
      title: tr('Chặng 1 · Chiếc xe đạp màu cam', 'Stage 1 · The orange bicycle'),
      story: tr(
        'Nina đang chuẩn bị “Ngày hội những chuyến đi xanh” ở Port-Lumière. Cô ấy cho bạn mượn một chiếc xe đạp màu cam để khảo sát các con phố. Đọc mẩu tin ở cửa tiệm để tìm xe và gặp Nina.',
        'Nina is preparing Port-Lumière’s “Green Journeys Day.” She lends you an orange bicycle to explore the streets. Read the shop notice to find the bike and meet Nina.'
      ),
      readingTitle: tr('Mẩu tin ở cửa tiệm sửa xe', 'A notice at the bicycle shop'),
      readingIntro: tr('Tìm màu xe, nơi để xe và cách liên lạc với Nina.', 'Find the bike’s colour, where it is parked, and how to contact Nina.'),
      sources: [
        {
          label: tr('Thông báo của Nina', 'Nina’s notice'),
          paragraphs: [
            'VÉLO À PRÊTER — Le vélo orange est devant la librairie, rue des Pêcheurs.',
            'Il a un panier noir et un antivol sous la selle. Nina vous attend à 10 h devant la mairie. Appelez le 06 23 14 58 90 si vous avez un problème.'
          ]
        }
      ],
      vocabulary: [
        ['prêter', 'cho mượn', 'to lend'],
        ['emprunter', 'mượn', 'to borrow'],
        ['un panier', 'giỏ xe', 'a basket'],
        ['un antivol', 'khóa chống trộm', 'a bike lock'],
        ['une selle', 'yên xe', 'a bicycle seat'],
        ['devant', 'phía trước', 'in front of']
      ],
      questions: [
        question('Nina cho mượn chiếc xe đạp màu gì?', 'What colour is the bicycle Nina lends?', ['Màu cam.', 'Màu xanh.', 'Màu đen.'], ['Orange.', 'Green.', 'Black.'], 0, 'Tìm màu đứng trước từ “vélo”.', 'Look for the colour before “vélo”.', 'Thông báo ghi “Le vélo orange”.', 'The notice says “Le vélo orange”.'),
        question('Chiếc xe đạp đang ở đâu?', 'Where is the bicycle?', ['Trước hiệu sách trên phố Pêcheurs.', 'Sau tòa thị chính.', 'Trong cửa tiệm sửa xe.'], ['In front of the bookshop on rue des Pêcheurs.', 'Behind the town hall.', 'Inside the bicycle shop.'], 0, 'Tìm từ chỉ vị trí “devant”.', 'Look for the location word “devant”.', 'Xe ở trước hiệu sách: “devant la librairie”.', 'The bike is in front of the bookshop: “devant la librairie”.'),
        question('Nina hẹn gặp bạn lúc mấy giờ?', 'What time does Nina arrange to meet you?', ['9 giờ.', '10 giờ.', '11 giờ.'], ['9:00.', '10:00.', '11:00.'], 1, 'Tìm giờ trong câu có “Nina vous attend”.', 'Find the time in the sentence with “Nina vous attend”.', 'Nina đợi bạn lúc 10 giờ trước tòa thị chính.', 'Nina is waiting at 10:00 in front of the town hall.')
      ],
      writing: {
        title: tr('Nhắn tin cho Nina', 'Message Nina'),
        prompt: tr('Viết khoảng 25–35 từ cho Nina. Bạn đã tìm thấy xe đạp màu cam trước hiệu sách; giỏ xe còn nguyên nhưng bạn không tìm thấy khóa. Hỏi Nina có khóa dự phòng không và hẹn gặp lúc 10 giờ.', 'Write about 25–35 words to Nina. You found the orange bicycle in front of the bookshop; the basket is there, but you cannot find the lock. Ask whether Nina has a spare lock and confirm meeting at 10.'),
        phrases: [
          ['J’ai trouvé le vélo.', 'Mình đã tìm thấy xe đạp.', 'I found the bicycle.'],
          ['Je ne trouve pas…', 'Mình không tìm thấy…', 'I can’t find…'],
          ['Est-ce que tu as… ?', 'Bạn có… không?', 'Do you have…?']
        ],
        checklist: [
          tr('Mình đã xác nhận tìm thấy xe.', 'I confirmed that I found the bike.'),
          tr('Mình đã nói rõ vấn đề với khóa.', 'I explained the problem with the lock.'),
          tr('Mình đã hỏi Nina và xác nhận giờ gặp.', 'I asked Nina and confirmed the meeting time.')
        ],
        sample: 'Salut Nina ! J’ai trouvé le vélo orange devant la librairie. Le panier est là, mais je ne trouve pas l’antivol. Est-ce que tu as un antivol de rechange ? On se retrouve à 10 h devant la mairie ? À bientôt, Linh.',
        end: tr('Nina mang đến một chiếc khóa dự phòng. Cả hai cùng xem bản đồ để chọn đường an toàn.', 'Nina brings a spare lock. Together, you look at a map and choose a safe route.')
      }
    },
    {
      title: tr('Chặng 2 · Con đường an toàn', 'Stage 2 · The safer route'),
      story: tr(
        'Nina muốn chọn con đường dễ đi đến thư viện để lấy tờ rơi cho ngày hội. Hãy đọc tin nhắn chỉ đường và tìm những điểm cần đi qua.',
        'Nina wants to find an easy route to the library to pick up flyers for the event. Read the directions and find the places along the way.'
      ),
      readingTitle: tr('Tin nhắn chỉ đường trong phố', 'A message with city directions'),
      readingIntro: tr('Theo dõi thứ tự các phố và chú ý biển báo.', 'Follow the street order and notice the road signs.'),
      sources: [
        {
          label: tr('Tin nhắn của Sami', 'Sami’s message'),
          paragraphs: [
            'Salut ! Depuis la mairie, prends la piste cyclable de la rue du Port.',
            'Au carrefour, tourne à droite et traverse au feu vert. Continue tout droit jusqu’au pont. La bibliothèque est juste après le pont, à gauche.'
          ]
        }
      ],
      vocabulary: [
        ['une piste cyclable', 'làn đường dành cho xe đạp', 'a cycle lane'],
        ['un carrefour', 'ngã tư', 'an intersection'],
        ['tourner à droite', 'rẽ phải', 'to turn right'],
        ['traverser', 'băng qua', 'to cross'],
        ['un feu vert', 'đèn xanh', 'a green light'],
        ['tout droit', 'đi thẳng', 'straight ahead'],
        ['un pont', 'cây cầu', 'a bridge']
      ],
      questions: [
        question('Từ tòa thị chính, bạn đi trên đường nào?', 'Which route do you take from the town hall?', ['Làn xe đạp ở phố du Port.', 'Đường rue des Pêcheurs.', 'Đường phía sau thư viện.'], ['The cycle lane on rue du Port.', 'Rue des Pêcheurs.', 'The street behind the library.'], 0, 'Tìm cụm “Depuis la mairie”.', 'Find the phrase “Depuis la mairie”.', 'Sami chỉ đường theo làn xe đạp ở rue du Port.', 'Sami directs you along the cycle lane on rue du Port.'),
        question('Ở ngã tư, bạn rẽ hướng nào?', 'Which way do you turn at the intersection?', ['Rẽ trái.', 'Rẽ phải.', 'Không rẽ.'], ['Left.', 'Right.', 'You do not turn.'], 1, 'Tìm cụm “Au carrefour”.', 'Find the phrase “Au carrefour”.', 'Tin nhắn ghi “tourne à droite”.', 'The message says “tourne à droite” (turn right).'),
        question('Thư viện nằm ở đâu so với cây cầu?', 'Where is the library in relation to the bridge?', ['Trước cây cầu, bên phải.', 'Ngay sau cây cầu, bên trái.', 'Đối diện tòa thị chính.'], ['Before the bridge, on the right.', 'Just after the bridge, on the left.', 'Opposite the town hall.'], 1, 'Tìm câu cuối có “après le pont”.', 'Look at the last sentence with “après le pont”.', 'Thư viện ở ngay sau cầu và bên trái.', 'The library is just after the bridge and on the left.')
      ],
      writing: {
        title: tr('Hỏi đường đến tiệm bánh', 'Ask for directions to the bakery'),
        prompt: tr('Viết khoảng 30–40 từ cho Sami. Bạn đang ở thư viện và muốn đến tiệm bánh rue du Port. Hỏi đường; cho biết bạn sẽ đi xe đạp, muốn dùng đường an toàn và cần biết chỗ rẽ ở ngã tư.', 'Write about 30–40 words to Sami. You are at the library and want to reach the bakery on rue du Port. Ask for directions; say you will ride your bike, want a safe route, and need to know where to turn at the intersection.'),
        phrases: [
          ['Comment aller à… ?', 'Đi đến… như thế nào?', 'How do I get to…?'],
          ['Je suis à…', 'Mình đang ở…', 'I am at…'],
          ['Je prends la piste cyclable.', 'Mình đi làn xe đạp.', 'I’ll take the cycle lane.']
        ],
        checklist: [
          tr('Mình đã nói mình đang ở đâu và muốn đi đâu.', 'I said where I am and where I want to go.'),
          tr('Mình đã hỏi ít nhất một câu chỉ đường.', 'I asked at least one directions question.'),
          tr('Mình đã nhắc đến xe đạp hoặc đường an toàn.', 'I mentioned the bike or a safe route.')
        ],
        sample: 'Salut Sami ! Je suis à la bibliothèque et je voudrais aller à la boulangerie, rue du Port. Je vais prendre mon vélo. Est-ce que je peux suivre la piste cyclable ? Au carrefour, je tourne à droite ou à gauche ? Merci pour ton aide ! À bientôt, Linh.',
        end: tr('Bạn đã tìm được lộ trình. Trên đường về, lốp xe sau bị xẹp!', 'You found the route. On the way back, the rear tyre goes flat!')
      }
    },
    {
      title: tr('Chặng 3 · Xưởng sửa xe nhỏ', 'Stage 3 · The little repair shop'),
      story: tr(
        'Lốp xe sau bị xẹp, nhưng ngày hội sắp bắt đầu. Aminata ở xưởng sửa xe có thể giúp bạn; đọc bảng thông tin để biết dịch vụ, giá và giờ nhận xe.',
        'The rear tyre is flat, but the event is almost here. Aminata at the repair shop can help; read the notice to find the service, price, and pick-up time.'
      ),
      readingTitle: tr('Bảng dịch vụ của xưởng sửa xe', 'The repair shop service board'),
      readingIntro: tr('Phân biệt giờ mở cửa với giờ bạn có thể nhận xe.', 'Distinguish opening hours from the time your bike will be ready.'),
      sources: [
        {
          label: tr('Xưởng Vélo Minute', 'Vélo Minute workshop'),
          paragraphs: [
            'RÉPARATION DE VÉLOS — Ouvert mardi–samedi, 9 h–18 h.',
            'Pneu crevé : réparation 8 €. Déposez le vélo avant 11 h. Il sera prêt à 15 h. Une pompe est disponible près de l’entrée.'
          ]
        }
      ],
      vocabulary: [
        ['un pneu crevé', 'lốp xe bị xẹp/thủng', 'a flat tyre'],
        ['réparer', 'sửa chữa', 'to repair'],
        ['déposer', 'để lại / giao xe', 'to drop off'],
        ['être prêt', 'sẵn sàng', 'to be ready'],
        ['une pompe', 'bơm xe', 'a pump'],
        ['une roue', 'bánh xe', 'a wheel']
      ],
      questions: [
        question('Sửa lốp xe xẹp giá bao nhiêu?', 'How much does a flat-tyre repair cost?', ['6 euro.', '8 euro.', '15 euro.'], ['€6.', '€8.', '€15.'], 1, 'Tìm dòng có “Pneu crevé”.', 'Find the line with “Pneu crevé”.', 'Giá sửa lốp xe xẹp là 8 euro.', 'A flat-tyre repair costs €8.'),
        question('Bạn cần để xe lại trước mấy giờ?', 'Before what time should you drop off the bike?', ['9 giờ.', '11 giờ.', '15 giờ.'], ['9:00.', '11:00.', '15:00.'], 1, 'Chú ý động từ “déposez”.', 'Look for the instruction “déposez”.', 'Bạn cần giao xe trước 11 giờ.', 'You should drop off the bike before 11:00.'),
        question('Xe sẽ sẵn sàng lúc nào?', 'When will the bike be ready?', ['11 giờ.', '15 giờ.', '18 giờ.'], ['11:00.', '15:00.', '18:00.'], 1, 'Tìm câu “Il sera prêt”.', 'Find the sentence “Il sera prêt”.', 'Thông báo nói xe sẽ sẵn sàng lúc 15 giờ.', 'The notice says it will be ready at 15:00.')
      ],
      writing: {
        title: tr('Để lại lời nhắn ở xưởng', 'Leave a message at the workshop'),
        prompt: tr('Viết khoảng 30–40 từ cho Aminata. Lốp sau xe bạn bị xẹp; bạn để xe lúc 10 giờ và có thể trả 8 euro. Hỏi xe có sẵn sàng lúc 15 giờ không và xin mượn một chiếc bơm trong lúc chờ.', 'Write about 30–40 words to Aminata. Your rear tyre is flat; you can drop off the bike at 10 and pay €8. Ask whether it will be ready at 15:00 and ask to borrow a pump while you wait.'),
        phrases: [
          ['Mon pneu est crevé.', 'Lốp xe của mình bị xẹp.', 'My tyre is flat.'],
          ['Je peux déposer le vélo à…', 'Mình có thể để xe lúc…', 'I can drop off the bike at…'],
          ['Est-ce que je peux emprunter… ?', 'Mình có thể mượn… không?', 'Can I borrow…?']
        ],
        checklist: [
          tr('Mình đã mô tả sự cố với lốp xe.', 'I described the tyre problem.'),
          tr('Mình đã nêu giờ và giá sửa.', 'I included the time and repair price.'),
          tr('Mình đã hỏi mượn bơm hoặc giờ nhận xe.', 'I asked to borrow a pump or about pick-up time.')
        ],
        sample: 'Bonjour Aminata ! Mon pneu arrière est crevé. Je peux déposer mon vélo à 10 h et payer 8 euros. Est-ce qu’il sera prêt à 15 h ? En attendant, est-ce que je peux emprunter une pompe ? Merci beaucoup. À bientôt, Linh.',
        end: tr('Xe đã sửa xong. Bạn kịp tham gia “Ngày hội những chuyến đi xanh”.', 'The bike is repaired just in time for Green Journeys Day.')
      }
    },
    {
      title: tr('Chặng 4 · Ngày hội những chuyến đi xanh', 'Stage 4 · Green Journeys Day'),
      story: tr(
        'Nina cùng các cửa tiệm địa phương tổ chức một ngày đi lại không dùng ô tô. Đọc áp phích để biết giờ xuất phát, lộ trình và cách tham gia.',
        'Nina and local shops are organizing a day without cars. Read the poster to find the start time, route, and how to take part.'
      ),
      readingTitle: tr('Áp phích sự kiện trong khu phố', 'A neighbourhood event poster'),
      readingIntro: tr('Tìm giờ xuất phát, nơi đăng ký và hoạt động cuối hành trình.', 'Find the start time, registration point, and the activity at the end of the route.'),
      sources: [
        {
          label: tr('Ngày hội của Port-Lumière', 'Port-Lumière event'),
          paragraphs: [
            'DÉFI DES PETITS TRAJETS — dimanche 12 septembre, départ à 9 h 30, place du Phare.',
            'Venez à vélo ou à pied ! Inscription gratuite à la mairie avant vendredi. Parcours facile de 4 km. À l’arrivée : goûter chez les petits commerçants. Bus numéro 3 : arrêt place du Phare.'
          ]
        }
      ],
      vocabulary: [
        ['un trajet', 'quãng đường / chuyến đi', 'a journey / trip'],
        ['un départ', 'giờ/nơi khởi hành', 'a departure / start'],
        ['un parcours', 'lộ trình', 'a route'],
        ['à pied', 'đi bộ', 'on foot'],
        ['une inscription', 'việc đăng ký', 'registration'],
        ['un commerçant', 'người buôn bán / chủ tiệm', 'a shopkeeper'],
        ['un arrêt de bus', 'trạm xe buýt', 'a bus stop']
      ],
      questions: [
        question('Ngày hội bắt đầu lúc mấy giờ?', 'What time does the event start?', ['9 giờ.', '9 giờ 30.', '12 giờ.'], ['9:00.', '9:30.', '12:00.'], 1, 'Tìm cụm “départ à”.', 'Look for “départ à”.', 'Áp phích ghi giờ xuất phát là 9 giờ 30.', 'The poster gives a 9:30 start.'),
        question('Đăng ký miễn phí ở đâu?', 'Where can you register for free?', ['Ở tòa thị chính.', 'Ở hiệu sách.', 'Trên xe buýt số 3.'], ['At the town hall.', 'At the bookshop.', 'On bus number 3.'], 0, 'Tìm câu có “Inscription gratuite”.', 'Find the sentence with “Inscription gratuite”.', 'Bạn đăng ký miễn phí ở mairie (tòa thị chính).', 'You can register for free at the mairie (town hall).'),
        question('Có hoạt động gì khi đến nơi?', 'What happens at the end of the route?', ['Mọi người sửa xe đạp.', 'Mọi người ăn nhẹ ở các cửa tiệm nhỏ.', 'Mọi người đi xem phim.'], ['People repair bicycles.', 'People have a snack at local shops.', 'People go to the cinema.'], 1, 'Đọc phần sau “À l’arrivée”.', 'Read the text after “À l’arrivée”.', 'Cuối hành trình có goûter (bữa ăn nhẹ) tại các cửa tiệm nhỏ.', 'At the end, there is a goûter (snack) at local shops.')
      ],
      writing: {
        title: tr('Mời bạn tham gia ngày hội', 'Invite a friend to the event'),
        prompt: tr('Viết khoảng 35–45 từ cho một người bạn. Mời bạn ấy tham gia ngày hội Chủ Nhật 12 tháng 9, xuất phát lúc 9 giờ 30 ở place du Phare. Lộ trình dài 4 km, có thể đi bộ hoặc đi xe đạp; cuối đường có bữa ăn nhẹ ở cửa tiệm địa phương.', 'Write about 35–45 words to a friend. Invite them to the event on Sunday, 12 September, starting at 9:30 at place du Phare. The route is 4 km; people can walk or cycle, and there is a snack at local shops at the end.'),
        phrases: [
          ['Tu veux participer à… ?', 'Bạn có muốn tham gia… không?', 'Would you like to join…?'],
          ['Le départ est à…', 'Xuất phát lúc…', 'The start is at…'],
          ['On peut y aller à vélo ou à pied.', 'Mình có thể đi xe đạp hoặc đi bộ.', 'We can go by bike or on foot.']
        ],
        checklist: [
          tr('Mình đã ghi ngày, giờ và nơi xuất phát.', 'I included the date, time, and starting point.'),
          tr('Mình đã nêu độ dài hoặc cách đi.', 'I mentioned the route length or travel options.'),
          tr('Mình đã mời bạn và nói về hoạt động cuối hành trình.', 'I invited my friend and mentioned the end activity.')
        ],
        sample: 'Salut Hugo ! Tu veux participer au Défi des petits trajets dimanche 12 septembre ? Le départ est à 9 h 30, place du Phare. Le parcours fait 4 km et on peut y aller à vélo ou à pied. À l’arrivée, il y a un goûter chez les petits commerçants. Ça te dit ? À bientôt, Linh.',
        end: tr('Bạn đã hoàn thành chuyến đi! Nina cảm ơn bạn đã khám phá những con đường thân thiện với xe đạp.', 'You finished the ride! Nina thanks you for exploring the bike-friendly streets.')
      }
    }
  ];

  const review = {
    readingIntro: tr('Bốn văn bản ngắn ôn lại thông báo, tin nhắn và thông tin dịch vụ.', 'Four short texts review notices, messages, and service information.'),
    exercises: [
      {
        title: tr('Ôn đọc 1 · Tin cho người đi xe đạp', 'Reading review 1 · A note for cyclists'),
        sources: [{
          label: tr('Ghi chú ở công viên', 'Park notice'),
          paragraphs: ['PARC DES MOUETTES — Les vélos restent près de l’entrée.', 'Merci de marcher à côté du vélo dans le parc. La piste cyclable reprend après le grand portail.']
        }],
        vocabulary: [['à côté de', 'bên cạnh', 'beside'], ['reprendre', 'tiếp tục lại', 'to start again']],
        questions: [
          question('Trong công viên, người đi xe đạp cần làm gì?', 'What should cyclists do inside the park?', ['Dắt xe bên cạnh.', 'Đi nhanh trên lối đi bộ.', 'Để xe ở hồ.'], ['Walk beside the bike.', 'Ride quickly on the footpath.', 'Leave the bike by the lake.'], 0, 'Tìm câu có “marcher à côté du vélo”.', 'Find “marcher à côté du vélo”.', 'Thông báo yêu cầu đi bộ bên cạnh xe.', 'The notice asks people to walk beside their bikes.'),
          question('Làn xe đạp tiếp tục ở đâu?', 'Where does the cycle lane continue?', ['Sau cổng lớn.', 'Trước lối vào.', 'Bên cạnh hồ.'], ['After the large gate.', 'Before the entrance.', 'Beside the lake.'], 0, 'Tìm cụm “après le grand portail”.', 'Find “après le grand portail”.', 'Làn xe đạp bắt đầu lại sau cổng lớn.', 'The cycle lane starts again after the large gate.')
        ]
      },
      {
        title: tr('Ôn đọc 2 · Tin nhắn đổi giờ', 'Reading review 2 · A time-change message'),
        sources: [{
          label: tr('Tin nhắn của Hugo', 'Hugo’s message'),
          paragraphs: ['Salut ! Le rendez-vous à la mairie est déplacé à 11 h parce qu’il pleut.', 'Prends ton casque. Nous irons à l’atelier après la pluie. Hugo']
        }],
        vocabulary: [['être déplacé', 'được đổi / dời lại', 'to be moved'], ['un casque', 'mũ bảo hiểm', 'a helmet']],
        questions: [
          question('Cuộc hẹn được dời đến lúc nào?', 'What time has the meeting been moved to?', ['10 giờ.', '11 giờ.', 'Sau bữa trưa.'], ['10:00.', '11:00.', 'After lunch.'], 1, 'Tìm giờ trong câu đầu.', 'Find the time in the first sentence.', 'Tin nhắn nói cuộc hẹn được dời đến 11 giờ.', 'The message says the meeting is moved to 11:00.'),
          question('Bạn cần mang theo vật gì?', 'What should you bring?', ['Mũ bảo hiểm.', 'Máy bơm.', 'Giỏ xe.'], ['A helmet.', 'A pump.', 'A basket.'], 0, 'Tìm câu bắt đầu bằng “Prends”.', 'Find the sentence beginning “Prends”.', 'Hugo nhắc bạn mang mũ bảo hiểm.', 'Hugo reminds you to bring a helmet.')
        ]
      },
      {
        title: tr('Ôn đọc 3 · Thông tin thuê xe', 'Reading review 3 · Bike rental information'),
        sources: [{
          label: tr('Quầy xe đạp bờ biển', 'Seaside bike stand'),
          paragraphs: ['LOCATION DE VÉLOS — 5 € la journée, casque compris.', 'Retour avant 18 h. Pour les enfants : vélo et casque gratuits avec un adulte.']
        }],
        vocabulary: [['la location', 'việc thuê', 'rental'], ['compris', 'đã bao gồm', 'included']],
        questions: [
          question('Giá thuê xe một ngày là bao nhiêu?', 'How much is a one-day bike rental?', ['3 euro.', '5 euro.', '8 euro.'], ['€3.', '€5.', '€8.'], 1, 'Tìm giá đứng trước “la journée”.', 'Find the price before “la journée”.', 'Giá thuê một ngày là 5 euro.', 'A one-day rental costs €5.'),
          question('Mũ bảo hiểm có tính thêm tiền không?', 'Does the helmet cost extra?', ['Có, 2 euro.', 'Không, đã bao gồm.', 'Chỉ miễn phí cho người lớn.'], ['Yes, €2 extra.', 'No, it is included.', 'Only adults get it free.'], 1, 'Tìm từ “compris”.', 'Find the word “compris”.', '“Casque compris” nghĩa là đã bao gồm mũ bảo hiểm.', '“Casque compris” means the helmet is included.')
        ]
      },
      {
        title: tr('Ôn đọc 4 · Chọn phương tiện', 'Reading review 4 · Choosing transport'),
        sources: [{
          label: tr('Bài đăng của Lou', 'Lou’s post'),
          paragraphs: ['Je vais au travail à vélo. Mon trajet dure quinze minutes et je ne cherche pas de parking.', 'Le bus est pratique quand il pleut, mais il y a beaucoup de monde le matin.']
        }],
        vocabulary: [['durer', 'kéo dài', 'to last'], ['chercher', 'tìm kiếm', 'to look for'], ['pratique', 'tiện lợi', 'convenient']],
        questions: [
          question('Lou đi làm bằng gì?', 'How does Lou get to work?', ['Bằng xe buýt.', 'Bằng xe đạp.', 'Bằng ô tô.'], ['By bus.', 'By bicycle.', 'By car.'], 1, 'Tìm câu “Je vais au travail”.', 'Find the sentence “Je vais au travail”.', 'Lou viết “à vélo” — bằng xe đạp.', 'Lou writes “à vélo” — by bicycle.'),
          question('Khi nào xe buýt tiện lợi với Lou?', 'When is the bus convenient for Lou?', ['Khi trời mưa.', 'Khi đường vắng.', 'Vào buổi tối.'], ['When it rains.', 'When the streets are empty.', 'In the evening.'], 0, 'Tìm phần có “Le bus est pratique”.', 'Find the part with “Le bus est pratique”.', 'Lou thấy xe buýt tiện lợi khi trời mưa.', 'Lou finds the bus convenient when it rains.')
        ]
      }
    ],
    writingIntro: {
      vi: 'Hai bài viết độc lập, mỗi bài ít nhất 60 từ. Đề bài cung cấp thông tin cần thiết; hãy tự xem lại, không có điểm ngữ pháp tự động.',
      en: 'Two independent writing tasks, each at least 60 words. The prompts provide the details you need; review your work yourself, as grammar is not automatically scored.'
    },
    writingTasks: [
      {
        title: tr('Ôn viết 1 · Một chuyến đi trong thành phố', 'Writing review 1 · A city trip'),
        prompt: tr('Viết ít nhất 60 từ cho diễn đàn lớp học. Kể về chuyến đi 4 km bằng xe đạp ở Port-Lumière: bạn đi qua làn xe đạp và cây cầu, dừng ở hiệu sách, rồi ăn nhẹ với bạn. Nêu điều bạn thích và một lý do.', 'Write at least 60 words for a class forum. Describe a 4 km bike trip in Port-Lumière: you followed a cycle lane and crossed a bridge, stopped at a bookshop, then had a snack with a friend. Say what you liked and give one reason.'),
        checklist: [
          tr('Mình đã kể các hoạt động theo trình tự.', 'I described the activities in order.'),
          tr('Mình đã nêu cảm nhận và một lý do.', 'I gave an opinion and a reason.'),
          tr('Bài viết có ít nhất 60 từ và dễ theo dõi.', 'The response has at least 60 words and is easy to follow.')
        ],
        phrases: [['D’abord… puis…', 'Đầu tiên… sau đó…', 'First… then…'], ['J’ai aimé… parce que…', 'Mình thích… bởi vì…', 'I liked… because…']],
        sample: 'Dimanche, j’ai fait une balade à vélo de quatre kilomètres à Port-Lumière avec mon amie. D’abord, nous avons suivi la piste cyclable près du port. Ensuite, nous avons traversé le pont et nous sommes arrêtées à la librairie. Après, nous avons pris un goûter chez un petit commerçant. J’ai beaucoup aimé cette sortie parce que la route était calme et nous avons découvert une nouvelle rue. Je veux refaire cette promenade bientôt.'
      },
      {
        title: tr('Ôn viết 2 · Gợi ý một cách đi lại', 'Writing review 2 · Suggest a way to travel'),
        prompt: tr('Viết ít nhất 60 từ cho bạn Hugo. Cảm ơn lời mời đến chợ Chủ Nhật. Bạn sẽ đến bằng xe đạp; xe có giỏ và khóa nhưng lốp trước hơi mềm. Hỏi Hugo có bơm không, đề xuất gặp lúc 10 giờ và nói bạn có thể đi xe buýt nếu trời mưa.', 'Write at least 60 words to your friend Hugo. Thank him for inviting you to the Sunday market. You will come by bicycle; it has a basket and lock, but the front tyre is a little soft. Ask whether Hugo has a pump, suggest meeting at 10, and say you can take the bus if it rains.'),
        checklist: [
          tr('Mình đã cảm ơn và xác nhận lời mời.', 'I thanked Hugo and confirmed the invitation.'),
          tr('Mình đã nêu kế hoạch đi xe và hỏi về bơm.', 'I explained my travel plan and asked about a pump.'),
          tr('Mình đã đề xuất giờ hẹn và phương án nếu trời mưa.', 'I suggested a meeting time and a rainy-day alternative.')
        ],
        phrases: [['Merci pour ton invitation.', 'Cảm ơn lời mời của bạn.', 'Thanks for your invitation.'], ['S’il pleut…', 'Nếu trời mưa…', 'If it rains…']],
        sample: 'Salut Hugo ! Merci pour ton invitation au marché dimanche. Je vais venir à vélo : j’ai un panier et un antivol, mais le pneu avant est un peu mou. Est-ce que tu as une pompe ? On peut se retrouver à 10 h devant la mairie. S’il pleut, je prendrai le bus numéro 3. J’ai hâte de découvrir le marché avec toi. À dimanche !'
      }
    ]
  };

  window.DELF_A2_GAME_02 = { episodes, review };
})();
