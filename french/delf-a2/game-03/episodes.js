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
      title: tr('Chặng 1 · Ngày đầu ở mái ấm', 'Stage 1 · The first day at the shelter'),
      story: tr(
        'Bạn bắt đầu làm tình nguyện tại mái ấm Les Petites Pattes. Camille, người phụ trách, đưa bạn xem bảng thông báo và nhờ bạn chuẩn bị cho ngày đón khách. Hãy tìm giờ họp và những thứ cần mang theo.',
        'You start volunteering at the Les Petites Pattes animal shelter. Camille, the coordinator, shows you the noticeboard and asks you to help prepare for visitors. Find the meeting time and what to bring.'
      ),
      readingTitle: tr('Thông báo dành cho tình nguyện viên', 'A notice for volunteers'),
      readingIntro: tr('Đọc giờ mở cửa và những hướng dẫn dành cho tình nguyện viên.', 'Read the opening hours and instructions for volunteers.'),
      sources: [{
        label: tr('Mái ấm Les Petites Pattes', 'Les Petites Pattes shelter'),
        paragraphs: [
          'REFUGE DES PETITES PATTES — Ouvert du mardi au samedi, de 9 h à 17 h.',
          'Réunion des bénévoles : samedi à 9 h dans le bureau. Apportez de vieilles serviettes. La nourriture est dans l’armoire bleue. Ne donnez pas de chocolat aux chiens.'
        ]
      }],
      vocabulary: [
        ['un refuge', 'mái ấm / nơi trú ẩn', 'a shelter'],
        ['un bénévole', 'tình nguyện viên', 'a volunteer'],
        ['une serviette', 'khăn tắm', 'a towel'],
        ['une armoire', 'tủ', 'a cupboard'],
        ['la nourriture', 'thức ăn', 'food']
      ],
      questions: [
        question('Mái ấm mở cửa vào những ngày nào?', 'Which days is the shelter open?', ['Từ thứ Ba đến thứ Bảy.', 'Chỉ Chủ Nhật.', 'Từ thứ Hai đến thứ Sáu.'], ['Tuesday to Saturday.', 'Sunday only.', 'Monday to Friday.'], 0, 'Tìm dòng có “Ouvert du… au…”.', 'Find the line with “Ouvert du… au…”.', 'Thông báo ghi “du mardi au samedi”.', 'The notice says “du mardi au samedi” (Tuesday to Saturday).'),
        question('Cuộc họp tình nguyện viên bắt đầu lúc mấy giờ?', 'What time does the volunteer meeting start?', ['8 giờ.', '9 giờ.', '17 giờ.'], ['8:00.', '9:00.', '17:00.'], 1, 'Tìm dòng “Réunion des bénévoles”.', 'Find the line “Réunion des bénévoles”.', 'Cuộc họp bắt đầu lúc 9 giờ sáng thứ Bảy.', 'The meeting starts at 9:00 on Saturday.'),
        question('Tình nguyện viên nên mang gì?', 'What should volunteers bring?', ['Khăn cũ.', 'Thức ăn sô-cô-la.', 'Một chiếc ghế.'], ['Old towels.', 'Chocolate treats.', 'A chair.'], 0, 'Tìm câu có “Apportez”.', 'Find the sentence with “Apportez”.', 'Thông báo yêu cầu mang khăn cũ.', 'The notice asks volunteers to bring old towels.')
      ],
      writing: {
        title: tr('Nhắn tin cho Camille', 'Message Camille'),
        prompt: tr('Viết khoảng 25–35 từ cho Camille. Xác nhận bạn sẽ đến mái ấm vào thứ Bảy lúc 9 giờ, nói rằng bạn sẽ mang khăn cũ và hỏi nên gặp Camille ở đâu.', 'Write about 25–35 words to Camille. Confirm you will come to the shelter on Saturday at 9:00, say you will bring old towels, and ask where to meet her.'),
        phrases: [
          ['Je serai là samedi à…', 'Mình sẽ có mặt thứ Bảy lúc…', 'I will be there on Saturday at…'],
          ['Je peux apporter…', 'Mình có thể mang…', 'I can bring…'],
          ['Où est-ce qu’on se retrouve ?', 'Chúng ta gặp nhau ở đâu?', 'Where shall we meet?']
        ],
        checklist: [
          tr('Mình đã xác nhận ngày và giờ đến.', 'I confirmed the day and arrival time.'),
          tr('Mình đã nói sẽ mang khăn cũ.', 'I said I would bring old towels.'),
          tr('Mình đã hỏi địa điểm gặp Camille.', 'I asked where to meet Camille.')
        ],
        sample: 'Bonjour Camille ! Je serai au refuge samedi à 9 h pour la réunion. Je peux apporter de vieilles serviettes. Est-ce qu’on se retrouve dans le bureau ? Merci et à samedi ! Linh',
        end: tr('Trong sân, bạn gặp Moka, một chú chó nhỏ vừa được đưa tới mái ấm. Trên cổ chú có chiếc vòng màu đỏ và một tấm thẻ xanh.', 'In the yard, you meet Moka, a small dog who has just arrived at the shelter. He wears a red collar with a blue tag.')
      }
    },
    {
      title: tr('Chặng 2 · Chú chó trong thông báo', 'Stage 2 · The dog in the notice'),
      story: tr(
        'Một người tên Hugo đang tìm chú chó Moka bị lạc. Chiếc vòng đỏ và tấm thẻ xanh trên cổ Moka giống hệt thông tin trên tờ thông báo. Hãy đọc kỹ để kiểm tra các manh mối trước khi liên lạc với Hugo.',
        'A person named Hugo is looking for his missing dog, Moka. Moka’s red collar and blue tag match the notice. Read carefully and check the clues before contacting Hugo.'
      ),
      readingTitle: tr('Thông báo tìm chó và ghi chú ở mái ấm', 'A lost-dog notice and a shelter note'),
      readingIntro: tr('Đối chiếu tên, đặc điểm và địa điểm để xem hai văn bản có nói về cùng một chú chó không.', 'Compare the name, description, and place to see whether both texts describe the same dog.'),
      sources: [
        {
          label: tr('Thông báo của Hugo', 'Hugo’s notice'),
          paragraphs: [
            'CHIEN PERDU — Moka est un petit chien blanc avec deux oreilles marron.',
            'Il porte un collier rouge et une médaille bleue. Il a disparu lundi matin près du parc des Cèdres. Merci de contacter Hugo.'
          ]
        },
        {
          label: tr('Ghi chú tiếp nhận', 'Shelter intake note'),
          paragraphs: [
            'Lundi, vers 9 h : un petit chien blanc et marron est arrivé au refuge.',
            'Il porte un collier rouge avec une médaille bleue. Il est calme et attend son maître.'
          ]
        }
      ],
      vocabulary: [
        ['perdu', 'bị lạc / bị mất', 'lost'],
        ['disparaître', 'biến mất', 'to disappear'],
        ['un collier', 'vòng cổ', 'a collar'],
        ['une médaille', 'thẻ đeo trên vòng cổ', 'a tag'],
        ['retrouver', 'tìm lại / đoàn tụ', 'to find again']
      ],
      questions: [
        question('Chú chó trong thông báo tên gì?', 'What is the dog in the notice called?', ['Moka.', 'Camille.', 'Hugo.'], ['Moka.', 'Camille.', 'Hugo.'], 0, 'Đọc dòng đầu của thông báo.', 'Read the first line of the notice.', 'Thông báo ghi “Moka est un petit chien”.', 'The notice says “Moka est un petit chien”.'),
        question('Moka đeo vòng cổ và thẻ màu gì?', 'What colours are Moka’s collar and tag?', ['Vòng xanh, thẻ đỏ.', 'Vòng đỏ, thẻ xanh.', 'Cả hai đều màu vàng.'], ['A blue collar and a red tag.', 'A red collar and a blue tag.', 'Both are yellow.'], 1, 'Tìm câu có “Il porte”.', 'Find the sentence with “Il porte”.', 'Moka có vòng đỏ và thẻ xanh.', 'Moka has a red collar and a blue tag.'),
        question('Moka bị lạc gần đâu?', 'Where was Moka lost?', ['Gần công viên des Cèdres.', 'Gần nhà ga.', 'Trong sân trường.'], ['Near Parc des Cèdres.', 'Near the train station.', 'In the schoolyard.'], 0, 'Tìm cụm “près du parc”.', 'Find the phrase “près du parc”.', 'Hugo nói Moka biến mất gần công viên des Cèdres.', 'Hugo says Moka went missing near Parc des Cèdres.')
      ],
      writing: {
        title: tr('Báo tin cho Hugo', 'Send Hugo a message'),
        prompt: tr('Viết khoảng 30–40 từ cho Hugo. Nói rằng mái ấm có một chú chó nhỏ màu trắng và nâu, đeo vòng đỏ cùng thẻ xanh. Hỏi Hugo có thể đến mái ấm vào thứ Bảy lúc 16 giờ không.', 'Write about 30–40 words to Hugo. Say the shelter has a small white-and-brown dog wearing a red collar and blue tag. Ask whether Hugo can come to the shelter on Saturday at 16:00.'),
        phrases: [
          ['Nous avons trouvé…', 'Chúng tôi đã tìm thấy…', 'We found…'],
          ['Il porte…', 'Chú ấy đeo…', 'He is wearing…'],
          ['Pouvez-vous venir… ?', 'Ông/bạn có thể đến… không?', 'Can you come…?']
        ],
        checklist: [
          tr('Mình đã mô tả chú chó và hai màu nhận dạng.', 'I described the dog and the two identifying colours.'),
          tr('Mình đã nói mái ấm đang giữ chú chó.', 'I said the shelter has the dog.'),
          tr('Mình đã đề xuất thứ Bảy lúc 16 giờ.', 'I suggested Saturday at 16:00.')
        ],
        sample: 'Bonjour Hugo ! Nous avons trouvé au refuge un petit chien blanc et marron. Il porte un collier rouge avec une médaille bleue. Je pense que c’est Moka. Pouvez-vous venir samedi à 16 h pour le voir ? Le refuge se trouve rue des Lilas. Merci, Camille.',
        end: tr('Hugo trả lời ngay. Ông ấy sẽ mang theo một tấm ảnh của Moka và đến mái ấm vào thứ Bảy.', 'Hugo replies right away. He will bring a photo of Moka and come to the shelter on Saturday.')
      }
    },
    {
      title: tr('Chặng 3 · Cuộc hẹn với Hugo', 'Stage 3 · The meeting with Hugo'),
      story: tr(
        'Camille cần bạn chuẩn bị đón Hugo. Ông ấy có một tấm ảnh để xác nhận chú chó và đang hỏi đường đến mái ấm. Đọc tin nhắn và thông báo xe buýt để chỉ đúng địa điểm, giờ hẹn.',
        'Camille needs your help to welcome Hugo. He has a photo to confirm the dog’s identity and asks for directions to the shelter. Read the message and bus notice to give the right place and time.'
      ),
      readingTitle: tr('Tin nhắn và thông báo xe buýt', 'A message and a bus notice'),
      readingIntro: tr('Tìm chi tiết xác nhận Moka và cách Hugo có thể đến mái ấm.', 'Find the clue that confirms Moka’s identity and how Hugo can get to the shelter.'),
      sources: [
        {
          label: tr('Tin nhắn của Hugo', 'Hugo’s message'),
          paragraphs: [
            'Merci pour votre message. Moka a une petite tache noire sur la patte gauche.',
            'Je viendrai samedi à 16 h au refuge, rue des Lilas. Je vais apporter sa photo.'
          ]
        },
        {
          label: tr('Thông báo xe buýt', 'Bus notice'),
          paragraphs: [
            'BUS 4 — Arrêt Pharmacie, rue des Lilas.',
            'Le refuge est à côté de la pharmacie, à cinq minutes à pied de l’arrêt.'
          ]
        }
      ],
      vocabulary: [
        ['une tache', 'vết đốm', 'a spot'],
        ['une patte', 'chân (động vật)', 'a paw'],
        ['à côté de', 'bên cạnh', 'next to'],
        ['un arrêt', 'trạm dừng', 'a stop'],
        ['à pied', 'đi bộ', 'on foot']
      ],
      questions: [
        question('Đặc điểm nào giúp Hugo nhận ra Moka?', 'Which detail will help Hugo recognize Moka?', ['Một đốm đen ở chân trái.', 'Một vòng cổ màu vàng.', 'Một cái đuôi màu trắng.'], ['A black spot on the left paw.', 'A yellow collar.', 'A white tail.'], 0, 'Tìm từ “tache noire”.', 'Look for “tache noire”.', 'Hugo nói Moka có đốm đen trên chân trái.', 'Hugo says Moka has a black spot on his left paw.'),
        question('Hugo sẽ đến mái ấm lúc nào?', 'When will Hugo come to the shelter?', ['Thứ Sáu lúc 15 giờ.', 'Thứ Bảy lúc 16 giờ.', 'Chủ Nhật lúc 9 giờ.'], ['Friday at 15:00.', 'Saturday at 16:00.', 'Sunday at 9:00.'], 1, 'Tìm câu có “Je viendrai samedi”.', 'Find the sentence with “Je viendrai samedi”.', 'Hugo hẹn đến vào thứ Bảy lúc 16 giờ.', 'Hugo will come on Saturday at 16:00.'),
        question('Từ trạm xe buýt đến mái ấm mất bao lâu đi bộ?', 'How long is the walk from the bus stop to the shelter?', ['Năm phút.', 'Mười lăm phút.', 'Ba mươi phút.'], ['Five minutes.', 'Fifteen minutes.', 'Thirty minutes.'], 0, 'Đọc câu cuối của thông báo xe buýt.', 'Read the last sentence of the bus notice.', 'Thông báo nói đi bộ năm phút từ trạm.', 'The notice says it is a five-minute walk from the stop.')
      ],
      writing: {
        title: tr('Nhắn tin cho người phụ trách', 'Message the coordinator'),
        prompt: tr('Viết khoảng 30–40 từ cho Camille. Xác nhận Hugo đến thứ Bảy lúc 16 giờ, mang theo ảnh. Mái ấm ở cạnh hiệu thuốc, gần trạm xe buýt số 4. Hỏi Camille có thể đón Hugo ở trạm không.', 'Write about 30–40 words to Camille. Confirm Hugo is coming on Saturday at 16:00 with a photo. The shelter is next to the pharmacy, near bus stop 4. Ask whether Camille can meet Hugo at the stop.'),
        phrases: [
          ['Hugo arrivera à…', 'Hugo sẽ đến lúc…', 'Hugo will arrive at…'],
          ['Le refuge est à côté de…', 'Mái ấm ở cạnh…', 'The shelter is next to…'],
          ['Est-ce que tu peux… ?', 'Bạn có thể… không?', 'Can you…?']
        ],
        checklist: [
          tr('Mình đã xác nhận giờ và ngày Hugo đến.', 'I confirmed Hugo’s day and arrival time.'),
          tr('Mình đã nhắc Hugo mang ảnh.', 'I mentioned that Hugo is bringing a photo.'),
          tr('Mình đã hỏi Camille về việc đón Hugo.', 'I asked Camille about meeting Hugo.')
        ],
        sample: 'Salut Camille ! Hugo arrivera samedi à 16 h avec une photo de Moka. Le refuge est à côté de la pharmacie, près de l’arrêt du bus 4. Est-ce que tu peux le retrouver à l’arrêt ? Je préparerai un bol d’eau pour Moka. À samedi !',
        end: tr('Hugo nhận ra đốm đen trên chân Moka. Hai người bạn mới đoàn tụ; giờ bạn giúp mái ấm chuẩn bị ngày hội mở cửa.', 'Hugo recognizes the black spot on Moka’s paw. The friends are reunited; now you help the shelter prepare its open day.')
      }
    },
    {
      title: tr('Chặng 4 · Ngày hội ở mái ấm', 'Stage 4 · Open day at the shelter'),
      story: tr(
        'Moka đã trở về với gia đình. Để cảm ơn các tình nguyện viên, Camille tổ chức ngày hội mở cửa và giới thiệu những con vật khác đang chờ một mái nhà. Hãy đọc áp phích để mời bạn bè cùng tham gia.',
        'Moka is back with his family. To thank the volunteers, Camille is organizing an open day and introducing other animals who need homes. Read the poster so you can invite your friends.'
      ),
      readingTitle: tr('Áp phích ngày hội mở cửa', 'An open-day poster'),
      readingIntro: tr('Tìm ngày, giờ và những thứ khách có thể đóng góp.', 'Find the date, opening hours, and what visitors can donate.'),
      sources: [{
        label: tr('Refuge des Petites Pattes', 'Les Petites Pattes shelter'),
        paragraphs: [
          'PORTES OUVERTES — Dimanche 14 juin, de 10 h à 15 h, rue des Lilas.',
          'Visite gratuite. Présentation des animaux à adopter à 11 h. Collecte de croquettes et de couvertures propres. Inscription des bénévoles à l’accueil avant vendredi.'
        ]
      }],
      vocabulary: [
        ['les portes ouvertes', 'ngày hội mở cửa', 'an open day'],
        ['adopter', 'nhận nuôi', 'to adopt'],
        ['une collecte', 'đợt quyên góp', 'a collection / drive'],
        ['des croquettes', 'thức ăn hạt cho thú cưng', 'dry pet food'],
        ['l’accueil', 'quầy tiếp đón', 'reception']
      ],
      questions: [
        question('Ngày hội diễn ra vào ngày nào?', 'When is the open day?', ['Chủ Nhật 14 tháng 6.', 'Thứ Sáu 12 tháng 6.', 'Thứ Bảy 20 tháng 6.'], ['Sunday, 14 June.', 'Friday, 12 June.', 'Saturday, 20 June.'], 0, 'Tìm dòng bắt đầu “PORTES OUVERTES”.', 'Find the line beginning “PORTES OUVERTES”.', 'Áp phích ghi “Dimanche 14 juin”.', 'The poster says “Dimanche 14 juin” (Sunday, 14 June).'),
        question('Khách có thể gặp những con vật chờ nhận nuôi lúc mấy giờ?', 'When can visitors meet the animals waiting to be adopted?', ['10 giờ.', '11 giờ.', '15 giờ.'], ['10:00.', '11:00.', '15:00.'], 1, 'Tìm cụm “Présentation des animaux”.', 'Find “Présentation des animaux”.', 'Phần giới thiệu con vật bắt đầu lúc 11 giờ.', 'The animal introductions start at 11:00.'),
        question('Khách có thể quyên góp những gì?', 'What can visitors donate?', ['Thức ăn hạt và chăn sạch.', 'Sách và đồ chơi trẻ em.', 'Xe đạp và mũ bảo hiểm.'], ['Dry pet food and clean blankets.', 'Books and children’s toys.', 'Bicycles and helmets.'], 0, 'Tìm cụm “Collecte de…”.', 'Find the phrase “Collecte de…”.', 'Mái ấm nhận thức ăn hạt và chăn sạch.', 'The shelter is collecting dry pet food and clean blankets.')
      ],
      writing: {
        title: tr('Mời bạn đến ngày hội', 'Invite a friend to the open day'),
        prompt: tr('Viết khoảng 35–45 từ cho một người bạn. Mời bạn ấy đến mái ấm Chủ Nhật 14 tháng 6 từ 10 đến 15 giờ. Có phần giới thiệu thú cưng lúc 11 giờ và khách có thể mang thức ăn hạt hoặc chăn sạch. Kể rằng Moka đã đoàn tụ với gia đình.', 'Write about 35–45 words to a friend. Invite them to the shelter on Sunday, 14 June, from 10:00 to 15:00. There is an animal presentation at 11:00; visitors can bring dry pet food or clean blankets. Tell them Moka has reunited with his family.'),
        phrases: [
          ['Tu veux venir à… ?', 'Bạn có muốn đến… không?', 'Would you like to come to…?'],
          ['La journée a lieu…', 'Ngày hội diễn ra…', 'The event takes place…'],
          ['Moka a retrouvé sa famille.', 'Moka đã đoàn tụ với gia đình.', 'Moka has reunited with his family.']
        ],
        checklist: [
          tr('Mình đã mời bạn và ghi đủ ngày, giờ.', 'I invited my friend and included the date and time.'),
          tr('Mình đã nêu hoạt động hoặc món quyên góp.', 'I mentioned an activity or donation.'),
          tr('Mình đã kể tin vui về Moka.', 'I shared the good news about Moka.')
        ],
        sample: 'Salut Nour ! Tu veux venir aux portes ouvertes du refuge dimanche 14 juin ? La journée commence à 10 h et finit à 15 h, rue des Lilas. À 11 h, on présentera les animaux qui cherchent une famille. Tu peux apporter des croquettes ou une couverture propre. J’ai une bonne nouvelle : Moka a retrouvé Hugo ! Il va très bien et il est déjà à la maison. J’espère que tu peux venir avec moi. À bientôt !',
        end: tr('Moka được đoàn tụ, còn mái ấm có thêm nhiều người bạn mới giúp đỡ. Cảm ơn bạn đã theo dấu những bàn chân nhỏ!', 'Moka is home again, and the shelter has new friends to help. Thank you for following the little pawprints!')
      }
    }
  ];

  const review = {
    readingIntro: tr('Bốn văn bản ngắn ôn lại thông báo, hồ sơ thú cưng, tin nhắn và thông tin đi lại.', 'Four short texts review notices, pet profiles, messages, and travel information.'),
    exercises: [
      {
        title: tr('Ôn đọc 1 · Lịch hẹn với bác sĩ thú y', 'Reading review 1 · A vet appointment'),
        sources: [{
          label: tr('Tin nhắn nhắc hẹn', 'Appointment reminder'),
          paragraphs: ['RAPPEL — Rendez-vous pour Plume jeudi à 10 h chez le vétérinaire.', 'Apportez son carnet de santé. Ne donnez pas de nourriture à Plume avant le rendez-vous.']
        }],
        vocabulary: [['un rendez-vous', 'cuộc hẹn', 'an appointment'], ['un vétérinaire', 'bác sĩ thú y', 'a vet'], ['un carnet de santé', 'sổ sức khỏe', 'a health record']],
        questions: [
          question('Plume có cuộc hẹn vào ngày và giờ nào?', 'When is Plume’s appointment?', ['Thứ Năm lúc 10 giờ.', 'Thứ Ba lúc 9 giờ.', 'Thứ Sáu lúc 17 giờ.'], ['Thursday at 10:00.', 'Tuesday at 9:00.', 'Friday at 17:00.'], 0, 'Tìm dòng có “Rendez-vous”.', 'Find the line with “Rendez-vous”.', 'Tin nhắn ghi thứ Năm lúc 10 giờ.', 'The message gives Thursday at 10:00.'),
          question('Bạn cần mang giấy tờ gì?', 'Which document should you bring?', ['Sổ sức khỏe của Plume.', 'Thẻ xe buýt.', 'Áp phích ngày hội.'], ['Plume’s health record.', 'A bus pass.', 'The open-day poster.'], 0, 'Tìm câu có “Apportez”.', 'Find the sentence with “Apportez”.', 'Bạn cần mang theo sổ sức khỏe.', 'You should bring the health record.')
        ]
      },
      {
        title: tr('Ôn đọc 2 · Hồ sơ của chú mèo Plume', 'Reading review 2 · Plume’s pet profile'),
        sources: [{
          label: tr('Hồ sơ nhận nuôi', 'Adoption profile'),
          paragraphs: ['PLUME — Chatte de deux ans, calme et propre.', 'Elle aime les endroits tranquilles. Elle peut vivre en appartement. Venez la rencontrer samedi entre 14 h et 16 h.']
        }],
        vocabulary: [['calme', 'hiền / điềm tĩnh', 'calm'], ['propre', 'sạch sẽ', 'clean'], ['rencontrer', 'gặp', 'to meet']],
        questions: [
          question('Plume bao nhiêu tuổi?', 'How old is Plume?', ['Hai tuổi.', 'Ba tuổi.', 'Năm tuổi.'], ['Two years old.', 'Three years old.', 'Five years old.'], 0, 'Tìm cụm “de deux ans”.', 'Find “de deux ans”.', 'Hồ sơ nói Plume hai tuổi.', 'The profile says Plume is two years old.'),
          question('Plume thích nơi như thế nào?', 'What kind of place does Plume like?', ['Nơi yên tĩnh.', 'Nơi đông người.', 'Nơi ở ngoài trời.'], ['A quiet place.', 'A busy place.', 'An outdoor place.'], 0, 'Tìm câu có “Elle aime”.', 'Find the sentence with “Elle aime”.', 'Plume thích những nơi yên tĩnh.', 'Plume likes quiet places.')
        ]
      },
      {
        title: tr('Ôn đọc 3 · Tin nhắn về giờ cho ăn', 'Reading review 3 · A feeding-time message'),
        sources: [{
          label: tr('Tin của Camille', 'Camille’s message'),
          paragraphs: ['Bonjour ! Donne à manger aux chiens à 8 h et à 18 h.', 'Nettoie les gamelles après le repas. La promenade du soir commence à 18 h 30. Merci !']
        }],
        vocabulary: [['donner à manger', 'cho ăn', 'to feed'], ['nettoyer', 'làm sạch', 'to clean'], ['une gamelle', 'bát ăn của thú cưng', 'a pet bowl']],
        questions: [
          question('Bạn cho chó ăn vào lúc nào?', 'When should you feed the dogs?', ['8 giờ và 18 giờ.', '9 giờ và 17 giờ.', 'Chỉ buổi tối.'], ['At 8:00 and 18:00.', 'At 9:00 and 17:00.', 'Only in the evening.'], 0, 'Tìm các giờ trong câu đầu.', 'Find the times in the first sentence.', 'Tin nhắn ghi 8 giờ và 18 giờ.', 'The message gives 8:00 and 18:00.'),
          question('Khi nào bắt đầu buổi đi dạo tối?', 'When does the evening walk start?', ['18 giờ.', '18 giờ 30.', '19 giờ.'], ['18:00.', '18:30.', '19:00.'], 1, 'Tìm dòng có “promenade du soir”.', 'Find the line with “promenade du soir”.', 'Buổi đi dạo bắt đầu lúc 18 giờ 30.', 'The walk starts at 18:30.')
        ]
      },
      {
        title: tr('Ôn đọc 4 · Trạm xe buýt thay đổi', 'Reading review 4 · A bus stop change'),
        sources: [{
          label: tr('Thông báo của thành phố', 'City notice'),
          paragraphs: ['TRAVAUX RUE DES LILAS — Jusqu’à vendredi, l’arrêt Pharmacie du bus 4 est déplacé.', 'Le nouvel arrêt est en face de la mairie. Il se trouve à deux minutes à pied de l’ancien arrêt.']
        }],
        vocabulary: [['des travaux', 'công trình sửa chữa', 'roadworks'], ['être déplacé', 'được dời đi', 'to be moved'], ['en face de', 'đối diện', 'opposite']],
        questions: [
          question('Trạm Pharmacie của xe buýt số mấy bị dời?', 'Which bus stop is being moved?', ['Xe buýt số 3.', 'Xe buýt số 4.', 'Xe buýt số 8.'], ['Bus 3.', 'Bus 4.', 'Bus 8.'], 1, 'Tìm cụm “l’arrêt Pharmacie du bus”.', 'Find “l’arrêt Pharmacie du bus”.', 'Thông báo nói trạm của xe buýt số 4 bị dời.', 'The notice says the stop for bus 4 is being moved.'),
          question('Trạm mới nằm ở đâu?', 'Where is the new stop?', ['Đối diện tòa thị chính.', 'Sau mái ấm.', 'Trong công viên.'], ['Opposite the town hall.', 'Behind the shelter.', 'Inside the park.'], 0, 'Tìm câu có “Le nouvel arrêt”.', 'Find the sentence with “Le nouvel arrêt”.', 'Trạm mới ở đối diện tòa thị chính.', 'The new stop is opposite the town hall.')
        ]
      }
    ],
    writingTasks: [
      {
        title: tr('Ôn viết 1 · Một ngày làm tình nguyện', 'Writing review 1 · A day volunteering'),
        prompt: tr('Viết ít nhất 60 từ cho diễn đàn lớp. Kể về ngày thứ Bảy ở mái ấm: bạn đến lúc 9 giờ, mang khăn cũ, cho chó ăn và gặp Moka. Hugo đến lúc 16 giờ, nhận ra đốm đen ở chân trái và đưa Moka về nhà. Nêu cảm xúc của bạn.', 'Write at least 60 words for a class forum. Describe Saturday at the shelter: you arrived at 9:00 with old towels, fed the dogs, and met Moka. Hugo came at 16:00, recognized the black spot on Moka’s left paw, and took him home. Say how you felt.'),
        checklist: [
          tr('Mình đã kể các việc theo trình tự.', 'I described the events in order.'),
          tr('Mình đã nêu chi tiết Moka đoàn tụ với Hugo.', 'I included how Moka reunited with Hugo.'),
          tr('Bài viết có ít nhất 60 từ và có cảm xúc cá nhân.', 'The response has at least 60 words and includes a personal feeling.')
        ],
        phrases: [['D’abord… puis…', 'Đầu tiên… sau đó…', 'First… then…'], ['J’étais content(e) parce que…', 'Mình vui vì…', 'I was happy because…']],
        sample: 'Samedi, j’ai passé la journée au refuge Les Petites Pattes. Je suis arrivé à 9 h avec de vieilles serviettes. D’abord, j’ai aidé Camille à donner à manger aux chiens. Ensuite, j’ai rencontré Moka, un petit chien blanc et marron. Hugo est venu à 16 h avec une photo. Il a reconnu la tache noire sur la patte gauche de Moka et il l’a ramené à la maison. J’étais très heureux parce que les deux amis étaient enfin réunis.',
      },
      {
        title: tr('Ôn viết 2 · Rủ bạn đến ngày hội', 'Writing review 2 · Invite a friend to open day'),
        prompt: tr('Viết ít nhất 60 từ cho Nour. Rủ bạn đến ngày hội ở mái ấm Chủ Nhật 14 tháng 6, từ 10 đến 15 giờ, ở rue des Lilas. Lúc 11 giờ có phần giới thiệu thú cưng; khách có thể mang thức ăn hạt hoặc chăn sạch. Nhắc bạn rằng xe buýt số 4 đang dừng đối diện tòa thị chính.', 'Write at least 60 words to Nour. Invite her to the shelter open day on Sunday, 14 June, from 10:00 to 15:00 at rue des Lilas. There is an animal presentation at 11:00; visitors can bring dry pet food or clean blankets. Mention that bus 4 is stopping opposite the town hall.'),
        checklist: [
          tr('Mình đã mời Nour và ghi rõ ngày, giờ, địa điểm.', 'I invited Nour and included the date, time, and place.'),
          tr('Mình đã nhắc hoạt động hoặc món quyên góp.', 'I mentioned the activity or donation.'),
          tr('Mình đã nhắc cách đi xe buýt.', 'I mentioned the bus information.')
        ],
        phrases: [['Tu veux venir avec moi ?', 'Bạn muốn đi cùng mình không?', 'Would you like to come with me?'], ['On peut apporter…', 'Chúng ta có thể mang…', 'We can bring…']],
        sample: 'Salut Nour ! Tu veux venir avec moi aux portes ouvertes du refuge dimanche 14 juin ? La journée a lieu rue des Lilas, de 10 h à 15 h. À 11 h, nous pourrons rencontrer les animaux qui cherchent une famille. On peut apporter des croquettes ou une couverture propre pour aider le refuge. Le bus 4 s’arrête en face de la mairie à cause des travaux. Nous pouvons nous retrouver à l’arrêt et marcher ensemble jusqu’au refuge. J’espère que tu peux venir !'
      }
    ]
  };

  window.DELF_A2_GAME_03 = { episodes, review };
})();
