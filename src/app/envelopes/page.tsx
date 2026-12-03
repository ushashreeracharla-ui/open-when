
"use client";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

const letters = [
    {
        prompt: "You miss me more than usual",
        message: "I wish I could be beside you right now. I would pull you into the longest hug and remind you that distance cannot change what you mean to me. Until that moment comes, imagine my arms around you. You are never far from my heart."
    },
    {
        prompt: "You wish I were beside you",
        message: "If I could choose where to be right now, it would be right beside you. No grand adventure, no expensive place, just you and me sharing an ordinary moment. Somehow, those are always my favourite moments."
    },
    {
        prompt: "You need to hear my voice",
        message: "Close your eyes for a moment and imagine me telling you how much I love you. I hope my voice brings you the same comfort that your presence brings me. I cannot wait until we can talk without watching the clock."
    },
    {
        prompt: "The distance feels difficult",
        message: "I know some days the distance feels unfair. I wish I could make it disappear with a snap of my fingers. But please remember, we are not just waiting for the next meeting. We are building something worth coming home to."
    },
    {
        prompt: "You are remembering our moments",
        message: "Do you ever replay our little moments in your head? I do. The silly conversations, the unexpected smiles and even the quiet moments when we had nothing to say. Those memories are treasures I carry everywhere."
    },
    {
        prompt: "You wish you could hug me",
        message: "Consider this letter a hug sent across every mile between us. Hold it close, take a deep breath and imagine me saying, 'I've got you.' One day soon, this paper hug will become a real one."
    },
    {
        prompt: "You feel a little lonely",
        message: "I wish I could sit beside you and make the silence feel less lonely. Until then, remember that someone is thinking about you, cheering for you and looking forward to seeing your smile again. That someone is me."
    },
    {
        prompt: "You are counting the days",
        message: "Every day brings us a little closer to the next hello. I know counting the days can feel slow, but imagine how beautiful that first moment together will be. I am saving a thousand little things to tell you."
    },
    {
        prompt: "You want to remember our first meeting",
        message: "I wonder if you remember how everything felt when we first met. I could never have guessed how important you would become to me. If I could go back, I would still walk towards you, every single time."
    },
    {
        prompt: "You need a reason to smile",
        message: "Here is your official reminder that someone thinks your smile is one of the loveliest things in this world. So please give me one, even if it is a tiny one. I am sending you a thousand kisses."
    },
    {
        prompt: "You want to feel close to me",
        message: "We may not be sharing the same room today, but we are still sharing so many little things: our thoughts, our stories, our hopes and our love. That connection is something I never want to take for granted."
    },
    {
        prompt: "You are looking at our pictures",
        message: "I hope every picture makes you smile before it makes you miss me. Each one holds a little piece of our story. And the best part? We have so many more memories waiting to be made together."
    },
    {
        prompt: "You wish we could spend today together",
        message: "I would have loved to spend today with you. We could do absolutely nothing and I would still call it a perfect day. Your company has a way of making ordinary things feel extraordinary."
    },
    {
        prompt: "You need a little reassurance",
        message: "Please do not let the miles make you question your place in my life. You matter to me, your feelings matter to me and what we share matters to me. I am here, choosing us, one day at a time."
    },
    {
        prompt: "You are missing our conversations",
        message: "I miss the way one conversation with you can turn into hours without either of us noticing. I miss your stories, your random thoughts and the little details you share. Save some stories for me. I want to hear them all."
    },
    {
        prompt: "You want to relive our favourite memory",
        message: "If I could revisit one moment with you, I would choose a moment when neither of us was trying to make anything special. We were simply being ourselves. That is what I love most about us."
    },
    {
        prompt: "You wish I could hold your hand",
        message: "Imagine my hand finding yours, our fingers fitting together like they always do. There is something so comforting about that little gesture. Until I can hold your hand again, know that I am holding you in my thoughts."
    },
    {
        prompt: "You are having a difficult evening",
        message: "I wish I could bring you something warm, sit beside you and listen to everything on your mind. You do not have to pretend to be okay with me. Take your time. I am on your side, always."
    },
    {
        prompt: "You want to remember why we chose each other",
        message: "Out of all the people we could have met, somehow our paths crossed. I do not believe every day will be perfect, but I believe the little things we keep choosing to do for each other make this story beautiful."
    },
    {
        prompt: "You need a warm reminder of us",
        message: "Here is a little reminder: you are loved, you are appreciated and you are an important part of my world. No busy day or long distance can make me forget the happiness you bring into my life."
    },
    {
        prompt: "You are dreaming about our next meeting",
        message: "I keep imagining the next time I see you. The first look, the smile, the hug and that lovely feeling of finally being in the same place again. I hope we never stop looking forward to moments like these."
    },
    {
        prompt: "You want to hear something sweet",
        message: "If I had to choose my favourite place, I would not name a city or a country. I would choose wherever you are. You have become my favourite part of so many ordinary days."
    },
    {
        prompt: "You are feeling emotional",
        message: "It is okay to miss someone deeply. It only means that what you share holds meaning. Let yourself feel whatever you are feeling today. I wish I could make things easier, but I hope this letter makes you feel a little less alone."
    },
    {
        prompt: "You need to feel loved",
        message: "You do not have to earn my affection by having a perfect day, saying the perfect thing or always being cheerful. You deserve kindness on your difficult days too. I hope you never forget how precious you are to me."
    },
    {
        prompt: "You simply want a letter from me",
        message: "No special occasion, no big reason and no particular date. I simply wanted you to have these words. Somewhere in the middle of my ordinary day, I thought of you and felt lucky that our story exists."
    }
];

const lowLetters = [
    {
        prompt: "You are having a really bad day",
        message: "My love, I wish I could take the weight of today off your shoulders. You don't have to solve everything right now. Take a breath, rest if you need to, and remember that one difficult day does not define your life. I am proud of you, even on the days you feel you haven't done enough."
    },
    {
        prompt: "You feel like giving up",
        message: "Please pause for a moment, sweetheart. Look at how far you have already come. I know things may feel impossible right now, but you don't have to figure out your entire future today. Just take the next little step. I'll be cheering for you."
    },
    {
        prompt: "You think you are not good enough",
        message: "I wish you could see yourself through my eyes for just a moment. You would see someone wonderfully imperfect, someone worth loving, someone with a heart that deserves kindness. You never have to become someone else to be enough for me."
    },
    {
        prompt: "You need someone to listen",
        message: "You don't always need advice, answers or solutions. Sometimes you just need someone who will listen without judging. I want to be that person for you. Tell me everything, even the things you think are too small to matter."
    },
    {
        prompt: "Everything feels overwhelming",
        message: "One thing at a time, my love. You don't have to carry tomorrow's worries along with today's responsibilities. Let the unnecessary things wait. Drink some water, breathe slowly and give yourself permission to take a break."
    },
    {
        prompt: "You are doubting yourself",
        message: "Remember all those moments when you thought you couldn't do something, and somehow you found a way through? That strength is still inside you. You may not feel confident today, but I believe in you."
    },
    {
        prompt: "You feel left behind",
        message: "Your journey does not have to look like anyone else's. There is no race you need to win and no timeline you need to follow. Your story is unfolding in its own beautiful way. Please be patient with yourself."
    },
    {
        prompt: "You need a little encouragement",
        message: "Here is your reminder to keep going, even if today you can only manage something small. Small steps count. Quiet progress counts. Trying again counts. I hope you give yourself the same encouragement you so freely give others."
    },
    {
        prompt: "You feel like crying",
        message: "If tears are what your heart needs today, let them come. You don't have to hide every difficult feeling behind a smile. Being emotional doesn't make you weak. I wish I could sit beside you, hold your hand and let you feel everything without explaining."
    },
    {
        prompt: "You feel unappreciated",
        message: "I notice the little things you do. I notice your effort, your kindness and the way you keep showing up even when things are difficult. Please don't mistake someone else's failure to appreciate you for a lack of value in you."
    },
    {
        prompt: "You are scared of the future",
        message: "We don't need to know every detail of what comes next. We can make plans, change them, learn and grow along the way. Whatever tomorrow brings, I hope you meet it with a little more courage and a little less fear."
    },
    {
        prompt: "You feel alone in a crowded room",
        message: "Sometimes loneliness isn't about being physically alone. Sometimes it's about wishing someone understood what is happening inside you. I want you to know that your feelings deserve space, attention and care. You don't have to pretend with me."
    },
    {
        prompt: "You made a mistake",
        message: "My love, making a mistake does not make you a mistake. You are allowed to learn, apologise, grow and try again. Please don't punish yourself forever for something you can learn from today."
    },
    {
        prompt: "You are being too hard on yourself",
        message: "Imagine if someone you loved spoke to themselves the way you sometimes speak to yourself. Would you let them be so unkind? Please offer yourself some of the patience and tenderness you offer everyone else."
    },
    {
        prompt: "You feel misunderstood",
        message: "I may not understand every feeling perfectly, but I want to understand. You don't need to find the perfect words or explain everything at once. Let me learn your world, one conversation at a time."
    },
    {
        prompt: "You feel exhausted",
        message: "You have permission to rest without feeling guilty. Your worth isn't measured by how much you accomplish in a day. Put down what can wait. Take care of the person who has been trying so hard: you."
    },
    {
        prompt: "You are afraid of disappointing me",
        message: "You don't have to be perfect to make me happy. I don't expect you to have everything figured out. I want the real you, including the uncertain days, the mistakes and the moments when you need a little extra patience."
    },
    {
        prompt: "You feel like nobody notices your efforts",
        message: "Even when nobody applauds, your effort still matters. Every little thing you do to keep moving forward deserves recognition. I hope you remember that progress doesn't always make noise."
    },
    {
        prompt: "You need a reminder of your strength",
        message: "You have survived days you once thought would be impossible. You have learned things you didn't know before and grown in ways you may not even notice. Don't underestimate the strength it took to get here."
    },
    {
        prompt: "You are comparing yourself to others",
        message: "Someone else's chapter cannot measure the beauty of yours. You are seeing their highlights while living through your own everyday moments. Put the comparisons aside for a while and give your own journey the attention it deserves."
    },
    {
        prompt: "You feel emotionally drained",
        message: "You don't have to be available to everyone all the time. It is okay to take a little space, protect your peace and spend time doing something that makes you feel like yourself again. Your heart needs care too."
    },
    {
        prompt: "You need to hear that I am proud of you",
        message: "I am proud of you. Not only for the achievements people can see, but also for the quiet battles you face, the effort you make and the courage it takes to keep trying. I hope you are proud of yourself too."
    },
    {
        prompt: "You are having trouble sleeping",
        message: "Let today's unfinished things wait until tomorrow. You don't need to solve every problem in your head tonight. Relax your shoulders, take a slow breath and allow yourself to rest. Tomorrow is another opportunity."
    },
    {
        prompt: "You feel you have lost your spark",
        message: "You haven't lost the person you are. Sometimes life simply becomes heavy, and the things that once made us smile take a little longer to reach us. Be gentle with yourself. You are still worthy of beautiful moments."
    },
    {
        prompt: "You need to remember how loved you are",
        message: "If today has made you forget your worth, let this letter remind you. You are important, your happiness matters and your presence makes a difference in my life. You don't have to earn love by being strong every single day."
    }
];

const loveLetters = [
    {
        prompt: "You need to feel loved",
        message: "My dearest, I hope you never question how special you are to me. You are not just someone in my life; you are one of the most beautiful parts of it. If I could choose again, I would still choose you."
    },
    {
        prompt: "You want to feel appreciated",
        message: "I notice the little things about you. Your efforts, your kindness, your patience and all the ways you make ordinary days feel special. Thank you for being exactly who you are."
    },
    {
        prompt: "You need a long hug",
        message: "Imagine me wrapping my arms around you, pulling you close and holding you for as long as you need. No words, no explanations, just a warm hug that says everything my heart wants you to know."
    },
    {
        prompt: "You want to hear something sweet",
        message: "If I had to describe my favourite feeling, it would be the happiness I get when I talk to you. You have this wonderful way of making even the simplest moments feel magical."
    },
    {
        prompt: "You need to feel special",
        message: "Among all the people in this world, you are the person who makes my heart feel at home. Never think you are ordinary to me. There is something about you that nobody else could ever replace."
    },
    {
        prompt: "You want to know why I chose you",
        message: "I chose you for the little things, the big things and all the things in between. I chose your smile, your heart, your silly moments and your beautiful imperfections. I choose you, again and again."
    },
    {
        prompt: "You need a reminder of your beauty",
        message: "You are beautiful in ways that go far beyond what a mirror can show. Your heart, your laughter, your kindness and the way you care make you even more wonderful."
    },
    {
        prompt: "You want to feel close to me",
        message: "Even when we are doing completely different things, I carry little thoughts of you throughout my day. A song, a place, a silly memory, and suddenly there you are in my thoughts again."
    },
    {
        prompt: "You need some extra affection",
        message: "Consider this letter a collection of kisses on your forehead, hugs from behind, fingers intertwined with yours and a thousand little reminders that you are adored."
    },
    {
        prompt: "You want to know what makes you special",
        message: "It is the way you laugh, the way you think, the way you care and even the little habits you don't notice. I love discovering new reasons to appreciate you."
    },
    {
        prompt: "You need reassurance about us",
        message: "Relationships are not about being perfect every day. They are about listening, learning, choosing each other and growing together. I want us to keep creating something beautiful, one day at a time."
    },
    {
        prompt: "You want a romantic confession",
        message: "Sometimes I look at you and wonder how I got so lucky. You make my ordinary world feel like a love story, and I hope I get to keep writing our chapters together."
    },
    {
        prompt: "You need to know I am thinking of you",
        message: "A little thought of you just crossed my mind, and it made me smile. I wish I could tell you every time you appear in my thoughts. You would probably never stop smiling."
    },
    {
        prompt: "You want to be reminded of our memories",
        message: "I wish I could collect every beautiful moment we have shared and keep them in a little box forever. Every laugh, every conversation and every ordinary day with you means more than you know."
    },
    {
        prompt: "You need to feel accepted",
        message: "You don't have to hide your imperfect sides from me. I want to know the real you, not just the version of yourself you think everyone expects to see. You deserve to be loved as you are."
    },
    {
        prompt: "You want a little morning love",
        message: "Good morning, my favourite person. I hope today brings you reasons to smile, little moments of happiness and reminders of how much you mean to me. If I could, I would start every morning beside you."
    },
    {
        prompt: "You need a sweet goodnight",
        message: "As the day comes to an end, I hope your heart feels peaceful. Close your eyes knowing that somewhere, someone is thinking about you and wishing you the sweetest dreams."
    },
    {
        prompt: "You want to feel admired",
        message: "I admire the person you are becoming. Your dreams, your determination and the way you keep being yourself inspire me. I hope you never stop seeing the wonderful things I see in you."
    },
    {
        prompt: "You need a little romance",
        message: "I want candlelit evenings, slow dances in the living room, unexpected flowers and long conversations that make us forget about time. Most of all, I want all those little moments with you."
    },
    {
        prompt: "You want to hear I miss you",
        message: "I miss your presence, your voice and those little moments when we laugh about absolutely nothing. Even the smallest things feel different when you aren't around."
    },
    {
        prompt: "You need to know you matter",
        message: "Your happiness matters to me. Your dreams matter to me. Your feelings matter to me. Never think that you are asking for too much simply because you want to feel cared for."
    },
    {
        prompt: "You want to feel celebrated",
        message: "Today, I am celebrating you. Not because you achieved something extraordinary, but simply because you exist. The world became a little more beautiful when you became part of mine."
    },
    {
        prompt: "You need a little surprise",
        message: "Surprise! This letter comes with unlimited imaginary hugs, an endless supply of forehead kisses and one very important reminder: you are my favourite notification, favourite conversation and favourite person."
    },
    {
        prompt: "You want to know my favourite thing about us",
        message: "My favourite thing about us is that we get to create our own little world. Our jokes, our memories, our traditions and all the tiny things that make our relationship uniquely ours."
    },
    {
        prompt: "You simply want to feel adored",
        message: "If love could be wrapped in paper, tied with a golden ribbon and delivered to your doorstep, I would send you a thousand parcels. Until then, let this letter remind you that you are deeply cherished."
    }
];

const angryLetters = [
    {
        prompt: "You are angry with me",
        message: "My love, I know something has upset you, and I don't want to dismiss how you feel. I may not understand everything yet, but I want to listen. You matter more to me than winning an argument."
    },
    {
        prompt: "I said something that hurt you",
        message: "I am sorry for the words that hurt you. I cannot take them back, but I can take responsibility for them. You deserved kindness, even in a difficult conversation. I want to do better."
    },
    {
        prompt: "You feel I don't understand you",
        message: "I don't want you to feel like you have to repeat your feelings just to be heard. Help me understand what I missed. I promise to listen with an open heart instead of preparing my next response."
    },
    {
        prompt: "We had a silly argument",
        message: "We really let a small thing turn into a big storm, didn't we? I don't want one difficult moment to take away the warmth we share. Can we take a breath, talk and find our way back to smiling?"
    },
    {
        prompt: "You need an apology",
        message: "I am sorry, genuinely. Not because I want the argument to end quickly, but because I care about how my actions affected you. I want my actions to show you that your feelings matter."
    },
    {
        prompt: "You need some space",
        message: "I understand if you need a little time to yourself. I won't force a conversation before you're ready. Take the space you need, and when you're comfortable, I would love to talk and understand."
    },
    {
        prompt: "You feel unheard",
        message: "Your voice deserves to be heard, especially by me. I don't want to interrupt, dismiss or assume what you're feeling. I want to understand your side properly, even when it is different from mine."
    },
    {
        prompt: "You think I take you for granted",
        message: "I never want you to feel like your love and effort are things I simply expect. I should appreciate you more openly and consistently. Thank you for telling me how you feel."
    },
    {
        prompt: "You are disappointed in me",
        message: "I know I may not have met your expectations, and I want to understand where I fell short. I don't want to make excuses. I want to learn what you needed from me and how I can show up better."
    },
    {
        prompt: "You feel we keep repeating the same fight",
        message: "I don't want us to keep hurting each other over the same things. Let's try to understand the pattern instead of only arguing about the latest moment. We deserve conversations that help us grow."
    },
    {
        prompt: "You need reassurance after a fight",
        message: "A disagreement doesn't erase the good things between us. We can be upset, disagree and still care deeply about each other. I want us to work through difficult moments with respect."
    },
    {
        prompt: "You feel I wasn't there for you",
        message: "I am sorry if you needed me and I wasn't present in the way you hoped. I want to understand what support looks like for you, because I don't want you to feel alone when you need me."
    },
    {
        prompt: "You want me to understand your side",
        message: "I know my perspective isn't the only one that matters. I want to step into your shoes and understand how the situation felt to you. Your experience matters just as much as mine."
    },
    {
        prompt: "You are tired of explaining yourself",
        message: "You shouldn't have to turn every feeling into a long explanation to deserve understanding. I want to pay more attention, ask better questions and notice the little things that matter to you."
    },
    {
        prompt: "You need a calm conversation",
        message: "Let's put aside the need to prove who is right for a moment. I want us to speak gently, listen carefully and find a solution together. We are partners, not opponents."
    },
    {
        prompt: "You feel I didn't keep my promise",
        message: "I understand why broken promises can hurt. Trust is built through consistency, not beautiful words alone. I want to acknowledge what happened and show you through my actions that I can be dependable."
    },
    {
        prompt: "You are upset about my behaviour",
        message: "I don't want to make you feel that your concerns are unimportant. If something I did made you uncomfortable or hurt you, I want to understand it and take responsibility where I need to."
    },
    {
        prompt: "You want us to stop blaming each other",
        message: "I don't want our conversations to become a search for someone to blame. I want us to look at what happened, understand how we both feel and decide how we can handle things better together."
    },
    {
        prompt: "You feel emotionally distant",
        message: "I miss the warmth between us. I don't want to ignore the distance or pretend everything is fine. I want to make time for honest conversations and little moments that bring us closer again."
    },
    {
        prompt: "You need me to be more patient",
        message: "I know that patience is something I need to practise, especially when emotions are high. You deserve time to express yourself without feeling rushed. I want to give our conversations that care."
    },
    {
        prompt: "You want to forgive but still feel hurt",
        message: "You don't have to pretend you're okay before you really are. Healing takes time, and forgiveness cannot be rushed. I want to respect your feelings and show you that I am willing to rebuild trust."
    },
    {
        prompt: "You think I don't notice your feelings",
        message: "I want to become better at noticing when something is bothering you, instead of waiting until it becomes too heavy. You deserve attention, consideration and genuine emotional care."
    },
    {
        prompt: "You need to know we are a team",
        message: "Whatever difficult conversation we have, I want to remember that it is us facing a problem, not us facing each other. I want to protect the respect and friendship at the heart of our relationship."
    },
    {
        prompt: "You want to start again after an argument",
        message: "Can we begin again, gently? We don't have to forget what happened, but we can learn from it. I would love for our next conversation to be kinder and our next moment to feel lighter."
    },
    {
        prompt: "You need to know I still choose us",
        message: "Even when things are difficult, I want to keep choosing honest communication, mutual respect and growth. I don't expect us to be perfect. I want us to keep building a relationship where both of us feel safe and valued."
    }
];

const happyLetters = [
    {
        prompt: "When you have really good news",
        message: "My love, I wish I could see your face right now. I hope you know how happy it makes me to see good things happening to you. You deserve every little victory and every beautiful moment. I am always cheering for you, louder than anyone else. Keep shining, my favourite person."
    },
    {
        prompt: "When you achieve something you've worked for",
        message: "You did it, sweetheart! I know how much effort, patience, and determination went into this moment. I am so proud of you. Never forget how capable you are. I hope you celebrate yourself today because you deserve every bit of this happiness."
    },
    {
        prompt: "When you cannot stop smiling",
        message: "I wish I could freeze this moment and keep that beautiful smile forever. Seeing you happy is one of my favourite things in this world. Whatever made you smile today, I hope life gives you a thousand more reasons to smile just like that."
    },
    {
        prompt: "When something unexpected makes you happy",
        message: "Isn't it wonderful when life surprises us with something good? I hope you enjoy every second of it. You deserve unexpected happiness, little miracles, and beautiful surprises. And if I could, I would add a hundred more surprises just to see you smile."
    },
    {
        prompt: "When you want to celebrate",
        message: "Today is worth celebrating, my love! Forget everything else for a little while. Enjoy yourself, laugh loudly, eat something delicious, and make memories. I hope you never feel guilty about enjoying the beautiful moments you worked so hard to reach."
    },
    {
        prompt: "When you feel proud of yourself",
        message: "I hope you take a moment to appreciate yourself today. Look at how far you have come and everything you have overcome. You should be proud of the person you are becoming. I am proud of you too, always."
    },
    {
        prompt: "When you have a perfect day",
        message: "I hope today stays in your memory as one of those days when everything felt right. Keep this happiness close to your heart. Even ordinary days can become extraordinary when they are filled with little moments that make us feel alive."
    },
    {
        prompt: "When you are excited about something",
        message: "I love hearing you talk about the things that excite you. Your enthusiasm is contagious, and I could listen to you for hours. Never hide that excitement or make yourself smaller. I want to see you chase everything that makes your heart happy."
    },
    {
        prompt: "When you receive a lovely surprise",
        message: "I hope that surprise made your entire day! You deserve thoughtful gestures, kind words, and moments that remind you how special you are. If I were there, I would be asking you to tell me every tiny detail."
    },
    {
        prompt: "When you laugh until your stomach hurts",
        message: "I hope you never run out of reasons to laugh like that. I want a lifetime of silly jokes, ridiculous conversations, and moments when neither of us can stop laughing. Your laughter is a sound I would happily listen to forever."
    },
    {
        prompt: "When you feel lucky",
        message: "I hope you know that I feel lucky too. Out of all the people in this world, I get to know you, care about you, and share pieces of life with you. You are one of the loveliest parts of my story."
    },
    {
        prompt: "When your dreams are coming true",
        message: "Look at you, getting closer to the things you once only imagined! I hope you never stop dreaming big. I will always want to see you grow, explore, succeed, and discover how much is possible for you."
    },
    {
        prompt: "When you want to share your happiness with me",
        message: "Tell me everything, even the smallest details. I want to hear what happened, what you felt, and what made your heart so happy. Your good news is never too small for me. I want to celebrate the little things with you too."
    },
    {
        prompt: "When you feel beautiful",
        message: "I hope you look at yourself today and see even a little of what I see. You are beautiful in ways that go beyond appearances. Your expressions, your kindness, your energy, and the way you make ordinary moments special all make you wonderful."
    },
    {
        prompt: "When you have a new opportunity",
        message: "This could be the beginning of something beautiful, and I hope you enjoy discovering where it takes you. Believe in your abilities and give yourself a chance. Whatever happens, I will be proud of you for being brave enough to try."
    },
    {
        prompt: "When you feel peaceful and content",
        message: "Stay in this moment for a while, my love. You do not always need to chase the next big thing. Sometimes happiness is simply a quiet mind, a comfortable place, and a heart that feels at peace. I hope you get many days like this."
    },
    {
        prompt: "When you are enjoying your favourite things",
        message: "I hope you enjoy every second of doing what you love. Never lose the little things that make you feel like yourself. Your hobbies, interests, favourite songs, and silly preferences are all part of the person I adore."
    },
    {
        prompt: "When someone appreciates you",
        message: "I hope you accept every kind word without questioning whether you deserve it. You work hard, you care deeply, and you bring something special into the lives of people around you. Let yourself feel appreciated today."
    },
    {
        prompt: "When you finish something difficult",
        message: "Finally, you made it through! I know it may have taken more energy than anyone realised, but you kept going. Now take a breath, relax, and enjoy the satisfaction of finishing something that once felt difficult."
    },
    {
        prompt: "When you feel inspired",
        message: "Follow that spark, sweetheart. Write the idea down, make the plan, take the first step, or simply enjoy imagining what could happen. I hope you never stop discovering new things that make your heart feel alive."
    },
    {
        prompt: "When you are having fun with friends",
        message: "Go make beautiful memories! Laugh, take pictures, enjoy the conversations, and be completely present. I love that you have moments and people outside our relationship that bring you happiness. You deserve a life full of joy."
    },
    {
        prompt: "When you feel grateful",
        message: "I hope you always find little reasons to be grateful, even on ordinary days. And I hope you know that I am grateful for you. Thank you for being yourself and for making my life a little more beautiful simply by being in it."
    },
    {
        prompt: "When you are looking forward to tomorrow",
        message: "I love that you have something exciting waiting for you. I hope tomorrow brings even more reasons to smile. Sleep with a happy heart tonight, knowing that beautiful moments are still waiting to find you."
    },
    {
        prompt: "When you want a happy memory of us",
        message: "Think about one of our happiest moments. Remember the little details, the laughter, the expressions, and how everything felt. I hope we keep collecting memories like that until we have far too many to count."
    },
    {
        prompt: "When you simply feel happy",
        message: "No special reason is needed, my love. If your heart feels light today, enjoy it. Dance a little, smile a little, and let yourself be happy without searching for a reason. You deserve happiness just because you exist."
    }
];

const reminderLetters = [
    {
        prompt: "When you forget how special you are",
        message: "I wish you could see yourself through my eyes, even for a minute. You would understand how much goodness, warmth, and beauty you carry. You are not ordinary to me. You are someone I feel incredibly lucky to have in my life."
    },
    {
        prompt: "When you doubt your abilities",
        message: "Remember everything you have already overcome. You have faced difficult days before and found a way through them. You are more capable than you sometimes believe. Give yourself the same encouragement you would give someone you love."
    },
    {
        prompt: "When you need to remember that I love you",
        message: "I love you in the little moments, in the quiet conversations, in the laughter, and even in the ordinary days when nothing special happens. My love is not limited to perfect moments. It is here through all the real ones."
    },
    {
        prompt: "When you feel like you're not enough",
        message: "You do not have to become someone else to deserve love. You do not need to be perfect, successful, or happy every single day. You are enough as you are, and I hope you never forget that."
    },
    {
        prompt: "When you need to remember how far you've come",
        message: "Think about the person you were a few years ago and everything you have learned since then. You have grown in ways you may not even notice. Be proud of your progress, even when there is still a long road ahead."
    },
    {
        prompt: "When you forget that you matter",
        message: "You matter more than you know. Your feelings matter, your dreams matter, your voice matters, and your presence makes a difference. Never believe that the world would be exactly the same without you."
    },
    {
        prompt: "When you need courage",
        message: "Take one small step, sweetheart. You do not need to have the entire journey figured out today. Courage is not about having no fear; it is about giving yourself a chance even when you are nervous. I believe in you."
    },
    {
        prompt: "When you feel behind in life",
        message: "Your journey does not have to look like anyone else's. There is no universal timetable for becoming who you want to be. You are allowed to grow slowly, change direction, rest, and begin again. Your story is still unfolding."
    },
    {
        prompt: "When you need a reminder of your strength",
        message: "You have a quiet strength that I admire so much. Even when things are difficult, you keep finding ways to move forward. I hope you recognise that strength in yourself, because I see it in you every day."
    },
    {
        prompt: "When you feel unappreciated",
        message: "I notice the little things you do, the effort you make, and the care you give. Even when nobody says it out loud, your efforts have value. I hope you receive the appreciation you deserve, especially from yourself."
    },
    {
        prompt: "When you need to hear that I'm proud of you",
        message: "I am proud of you, not only for what you achieve but for who you are. I am proud of your kindness, your patience, your courage, and the way you keep trying. You never have to earn my respect by being perfect."
    },
    {
        prompt: "When you forget to be kind to yourself",
        message: "Please speak to yourself gently today. You are human, and humans make mistakes, have difficult days, and need time to learn. You deserve patience from yourself too. Treat your own heart with the kindness you give to others."
    },
    {
        prompt: "When you need to remember that you are beautiful",
        message: "Your beauty is in your smile, your expressions, your thoughts, and the little things that make you uniquely you. You do not need anyone's approval to feel beautiful. I hope you see something lovely in yourself today."
    },
    {
        prompt: "When you feel like giving up",
        message: "Pause before you give up. Rest if you need to, change your approach if you must, and ask for help when things feel heavy. One difficult chapter does not decide your entire story. I believe there are still wonderful things ahead for you."
    },
    {
        prompt: "When you need to remember your worth",
        message: "Your worth is not measured by grades, achievements, appearance, money, or other people's opinions. You are valuable simply because you are you. Never let one disappointing day convince you otherwise."
    },
    {
        prompt: "When you feel alone",
        message: "Even when we are not in the same room, I hope you remember that someone is thinking of you with affection. You are worthy of connection, care, and understanding. Please reach out to the people who make you feel safe and supported."
    },
    {
        prompt: "When you need motivation",
        message: "Start with what you can do today. You do not need a perfect plan or endless motivation. Small efforts count, and consistency matters more than doing everything at once. I am cheering for every step you take."
    },
    {
        prompt: "When you forget how much you've taught me",
        message: "You have taught me things without even realising it: how to look at little moments differently, how to appreciate small gestures, and how meaningful a simple conversation can be. Knowing you has added something beautiful to my life."
    },
    {
        prompt: "When you feel misunderstood",
        message: "Your thoughts and feelings deserve to be heard. You do not have to explain yourself perfectly to deserve understanding. I hope you find people who listen with patience and care, and I want to keep learning how to understand you better."
    },
    {
        prompt: "When you need to remember that mistakes are okay",
        message: "One mistake cannot erase all the good things about you. Learn what you can, make things right where possible, and give yourself permission to move forward. You are allowed to be a work in progress."
    },
    {
        prompt: "When you feel uncertain about the future",
        message: "You do not need all the answers right now. Take life one day at a time and trust yourself to learn along the way. Whatever changes, I hope you keep making room for hope, curiosity, and new beginnings."
    },
    {
        prompt: "When you need a little confidence",
        message: "Stand a little taller and give yourself a chance. You have ideas worth sharing, dreams worth pursuing, and a voice worth hearing. Do not let fear convince you that you are less capable than you really are."
    },
    {
        prompt: "When you forget that you make me happy",
        message: "You make me happy in ways that are difficult to put into words. Sometimes it is just seeing your name appear on my screen or remembering something funny you said. Your presence brings warmth into my everyday life."
    },
    {
        prompt: "When you need to remember that you are loved",
        message: "You are loved on your confident days and your uncertain days, on your cheerful mornings and your quiet evenings. You do not have to do anything special to deserve affection. I hope you always feel safe being yourself with me."
    },
    {
        prompt: "When you need one last reminder",
        message: "Here is your reminder: you are important, you are capable, you are worthy of good things, and you do not have to face every challenge perfectly. Keep going at your own pace. I believe in you, and I am grateful that you are part of my life."
    }
];

const insecureLetters = [
    {
        prompt: "When you compare yourself to someone else",
        message: "My love, please remember that you are not in a competition with anyone. You have your own beauty, your own strengths, and your own story. Someone else's qualities do not take anything away from yours. I choose to appreciate you for exactly who you are."
    },
    {
        prompt: "When you don't feel beautiful",
        message: "I wish I could remind you how lovely you are every time you look in the mirror and doubt yourself. You are beautiful in your own way, even on the days you don't feel it. Please don't let one difficult moment change how you see yourself."
    },
    {
        prompt: "When you think I'm losing interest",
        message: "If something has made you feel distant from me, I want us to talk about it. I don't want you to sit with doubts alone. Your feelings matter to me, and I want to keep showing you care through my words and actions."
    },
    {
        prompt: "When you worry that you're too much",
        message: "You are not too much for having feelings, needing reassurance, or wanting to be understood. You deserve a relationship where you can express yourself honestly. I want us to learn how to understand each other better."
    },
    {
        prompt: "When you feel like you're not attractive enough",
        message: "You don't have to look a certain way to deserve affection. I love the little things that make you you, including the things you might not notice about yourself. Please be gentle with your reflection today."
    },
    {
        prompt: "When you get jealous",
        message: "I understand that jealousy can come from a place of fear or uncertainty. Let's talk about what you're feeling instead of letting assumptions grow between us. I want our relationship to be built on honesty, trust, and respect."
    },
    {
        prompt: "When you think someone is better than you",
        message: "There will always be people with different talents, appearances, and experiences. That doesn't make you less valuable. I don't need you to become someone else. I want to know the real you, with all the things that make you unique."
    },
    {
        prompt: "When you need reassurance about us",
        message: "You never have to pretend that everything is fine if something is worrying you. Ask me what you need to ask, and let's have an honest conversation. I want us to build trust through patience, consistency, and understanding."
    },
    {
        prompt: "When you feel awkward around me",
        message: "You don't have to be perfectly confident or say all the right things around me. I enjoy your silly moments, your quiet moments, and the times when you don't know what to say. You can simply be yourself."
    },
    {
        prompt: "When you worry about your flaws",
        message: "Nobody is made of perfect little pieces. We all have insecurities and things we are still learning to accept. You don't have to hide every imperfect part of yourself to be worthy of love and respect."
    },
    {
        prompt: "When you feel left out",
        message: "I hope you remember that you deserve to feel included, valued, and welcomed. If something has hurt you, your feelings are worth discussing. You never need to pretend that being left out doesn't bother you."
    },
    {
        prompt: "When you think you're boring",
        message: "I don't need every conversation to be exciting or every day to be an adventure. I enjoy the ordinary moments with you too. Sometimes simply sharing silence or talking about nothing is enough to make me happy."
    },
    {
        prompt: "When you worry about your past",
        message: "Your past is part of your story, but it doesn't define everything you are today. You are allowed to grow, learn, and become someone you are proud of. I want to know you as the person you are now."
    },
    {
        prompt: "When you feel emotionally sensitive",
        message: "Having a sensitive heart is not something you need to apologise for. Your feelings deserve care, even when they are difficult to explain. Take your time, breathe, and remember that you deserve to be listened to."
    },
    {
        prompt: "When you think you're difficult to love",
        message: "Relationships take patience, communication, and effort from both people. You don't have to be effortless or perfect to deserve love. We can learn each other's needs and work through difficult moments together."
    },
    {
        prompt: "When you worry about long distance",
        message: "Distance can make some days harder, but it doesn't make your feelings less meaningful. Let's keep making time for each other and finding little ways to feel connected. I look forward to the moments when we can be together again."
    },
    {
        prompt: "When you feel insecure about your smile",
        message: "I hope you don't hide your smile because you think it isn't perfect. I love seeing you happy and comfortable enough to laugh freely. Your smile doesn't need to look like anyone else's to be wonderful."
    },
    {
        prompt: "When you need to feel heard",
        message: "You don't need to find perfect words before telling me what is bothering you. We can take our time and figure things out together. I want to listen, not simply wait for my turn to speak."
    },
    {
        prompt: "When you think you're falling behind",
        message: "Please don't measure your life against someone else's timeline. You are allowed to take a different path and make progress at your own pace. I hope you give yourself credit for the effort you make every day."
    },
    {
        prompt: "When you worry that I don't understand you",
        message: "I may not understand everything immediately, but I want to keep learning. Tell me what I am missing, what you need, and how I can support you better. Understanding each other is something we can build together."
    },
    {
        prompt: "When you feel uncomfortable in your own skin",
        message: "You deserve to feel comfortable and respected in your own body. You don't owe anyone a particular appearance. I hope you can give yourself patience and care, especially on days when self-acceptance feels difficult."
    },
    {
        prompt: "When you fear being replaced",
        message: "You are not someone who needs to compete for a place in a healthy relationship. If you are feeling uncertain, let's talk openly about what would help you feel secure. Trust grows when we are honest and consistent with each other."
    },
    {
        prompt: "When you think your dreams are too small",
        message: "Your dreams don't have to impress anyone else to matter. If something makes you excited about your future, it deserves your attention. I will always respect the goals that make you feel fulfilled."
    },
    {
        prompt: "When you feel like hiding your emotions",
        message: "You are allowed to have difficult feelings without being ashamed of them. You don't need to act cheerful just to make things easier for everyone else. I hope you give yourself permission to be honest about how you feel."
    },
    {
        prompt: "When you need to remember why I choose you",
        message: "I choose to know you beyond first impressions and perfect days. I appreciate your personality, your thoughts, your laughter, and the little details that make you different from everyone else. You don't need to be anyone but yourself."
    }
];

const romanceLetters = [
    {
        prompt: "When you wish I could hold you",
        message: "If I were beside you right now, I would pull you close, wrap my arms around you, and let the rest of the world disappear for a little while. Until then, imagine the warmest hug waiting for you. I hope I get to hold you soon."
    },
    {
        prompt: "When you want a romantic date",
        message: "Imagine a quiet evening, soft music, warm lights, and just the two of us. We could talk for hours, laugh over silly things, and forget to check the time. Honestly, being with you is my favourite kind of date."
    },
    {
        prompt: "When you miss our kisses",
        message: "I wish I could give you a gentle kiss on your forehead right now, followed by one on your cheek and then a proper kiss that makes you smile. Until that moment arrives, save one for me."
    },
    {
        prompt: "When you want to hear something sweet",
        message: "You are my favourite notification, my favourite conversation, and one of my favourite reasons to smile. Even on an ordinary day, thinking about you makes things feel a little more beautiful."
    },
    {
        prompt: "When you want a slow dance",
        message: "If we had a song playing right now, I would hold your hand and ask you to dance with me. We wouldn't need perfect steps or a beautiful room. Just you, me, and a moment worth remembering."
    },
    {
        prompt: "When you wish we were watching the stars",
        message: "I would love to lie beside you under a sky full of stars, pointing out imaginary constellations and making up stories. I think even the quietest night would become special with you next to me."
    },
    {
        prompt: "When you want to feel close to me",
        message: "Close your eyes for a second and imagine my hand holding yours. Think of all the little moments we have shared and all the ones still waiting for us. No matter how busy life gets, I want us to keep choosing time for each other."
    },
    {
        prompt: "When you want a forehead kiss",
        message: "Consider this a little forehead kiss delivered through a letter. The kind that says you are safe to relax, that you don't need to explain anything, and that someone cares about you very much."
    },
    {
        prompt: "When you want compliments",
        message: "I adore the way your eyes light up when you talk about something you love. I adore your expressions, your voice, and the little habits you probably don't even notice. There are so many things about you that make me smile."
    },
    {
        prompt: "When you want a cosy evening together",
        message: "I picture us somewhere comfortable, sharing a blanket, watching something we may or may not finish, and stealing little moments to look at each other. That sounds like a perfect evening to me."
    },
    {
        prompt: "When you want to be spoiled with affection",
        message: "Today, you deserve extra hugs, extra kisses, extra compliments, and absolutely no shortage of affection. I hope you never feel silly for wanting tenderness. I love the little ways we make each other feel special."
    },
    {
        prompt: "When you wish I would hold your hand",
        message: "I love the simple thought of our hands finding each other without needing to say anything. It is such a small gesture, but somehow it can make an entire moment feel warmer. I hope I get to hold yours again soon."
    },
    {
        prompt: "When you want a romantic surprise",
        message: "Imagine opening the door to find your favourite flowers, a handwritten note, and me waiting with a smile. I would probably be more excited to see your reaction than anything else. You deserve thoughtful little surprises."
    },
    {
        prompt: "When you want to relive our first romantic moment",
        message: "I hope you remember how that moment felt. The excitement, the little nervousness, and the happiness of being close to each other. I would love to keep creating moments that give us that same wonderful feeling."
    },
    {
        prompt: "When you want a love song",
        message: "If I could choose a soundtrack for us, it would be full of songs that make me think of your smile, our conversations, and the memories we keep collecting. Every time I hear one, I would want to share it with you."
    },
    {
        prompt: "When you want to be kissed in the rain",
        message: "Picture us caught in a little rain, laughing because neither of us brought an umbrella. I would pull you close, look at you, and forget that we were getting wet. Sometimes the most romantic moments are the unexpected ones."
    },
    {
        prompt: "When you want to hear about our future dates",
        message: "I want little adventures with you: trying new restaurants, taking random walks, visiting places we've never seen, and finding our favourite corners of the world. I hope we never stop making time for dates, even when life gets busy."
    },
    {
        prompt: "When you want a long hug",
        message: "Here is a reminder that some hugs should last longer than a few seconds. The kind where you can breathe slowly, feel comfortable, and forget about everything outside that little moment. I hope I can give you one soon."
    },
    {
        prompt: "When you want to be called beautiful",
        message: "Beautiful is a word I could use for you a thousand times and still not feel like I've said enough. You have a way of making ordinary moments feel lovely, and I hope you never forget how special you are to me."
    },
    {
        prompt: "When you want a candlelight dinner",
        message: "I imagine a table for two, candlelight, delicious food, and a conversation that keeps going long after dinner ends. But even without fancy decorations, I would be happy sharing a simple meal with you."
    },
    {
        prompt: "When you want a little flirting",
        message: "I was trying to concentrate on something important, but then I thought about your smile. Now I have a serious problem: I miss you, I want your attention, and I think you owe me at least one kiss."
    },
    {
        prompt: "When you want to be close without speaking",
        message: "We don't always need a plan or a conversation. Sometimes I just want to sit beside you, feel your presence, and enjoy the quiet. Being comfortable together is one of the sweetest kinds of romance."
    },
    {
        prompt: "When you want a romantic goodnight",
        message: "Before you close your eyes tonight, imagine me wishing you the sweetest dreams and giving you one last kiss on your forehead. I hope your night is peaceful and your heart feels loved."
    },
    {
        prompt: "When you want to feel adored",
        message: "I hope you never wonder whether you are worth making an effort for. You are. I want to keep learning the little things that make you happy, remembering what matters to you, and finding new ways to show my affection."
    },
    {
        prompt: "When you just want romance",
        message: "Then let this letter be a tiny romantic moment. I would choose your hand in mine, your smile across the room, and another ordinary day made special because we shared it. If I had to choose again, I would still want to discover love with you."
    }
];

const futureLetters = [
    {
        prompt: "When you imagine our future home",
        message: "I wonder what our future home will look like. Maybe it will have cosy corners, photographs of our favourite memories, and a kitchen where we make a mess trying new recipes. Whatever it looks like, I hope it feels like a place where we can both be ourselves."
    },
    {
        prompt: "When you wonder where we'll be in five years",
        message: "I don't know exactly where life will take us in five years, but I hope we are still discovering new things, celebrating little victories, and supporting each other's dreams. I want us to keep growing as individuals and together."
    },
    {
        prompt: "When you dream about travelling together",
        message: "I want to collect passport stamps, photographs, funny travel stories, and memories with you. Whether it is a faraway country or a little town nearby, I think exploring somewhere new with you would be wonderful."
    },
    {
        prompt: "When you imagine growing old together",
        message: "I picture us years from now, remembering our younger days and laughing about the silly things we worried about. I hope we keep finding reasons to hold hands, make each other laugh, and choose each other through every season of life."
    },
    {
        prompt: "When you worry about our future",
        message: "It is okay not to know every detail of what comes next. The future is something we can talk about, plan for, and build one step at a time. I hope we face uncertainty with honesty, patience, and respect for each other's dreams."
    },
    {
        prompt: "When you imagine our first big adventure",
        message: "I hope we say yes to an adventure that becomes one of our favourite stories. Maybe we will get lost, take the wrong turn, or laugh at a plan that goes completely wrong. I think those imperfect moments could become the best memories."
    },
    {
        prompt: "When you think about our future celebrations",
        message: "I want to celebrate your achievements, our milestones, and all the little reasons to be happy. I hope our future is full of birthday surprises, meaningful anniversaries, spontaneous dinners, and moments that remind us how far we have come."
    },
    {
        prompt: "When you imagine our future mornings",
        message: "I imagine slow mornings, sleepy smiles, shared coffee or tea, and conversations about the day ahead. Nothing extravagant, just the comfort of having someone beside you and enjoying the simple beginning of another day."
    },
    {
        prompt: "When you think about building a life together",
        message: "A beautiful life isn't built in one perfect moment. It is built through everyday choices, honest conversations, shared responsibilities, and kindness. I hope we keep creating a life where both of us feel respected, supported, and happy."
    },
    {
        prompt: "When you want to make a bucket list for us",
        message: "Let's make a list of places to visit, foods to try, sunsets to watch, and experiences to share. We don't have to complete everything quickly. I just love the thought of having new things to look forward to together."
    },
    {
        prompt: "When you think about our future traditions",
        message: "Maybe we will create little traditions that become ours: a favourite weekend breakfast, a special anniversary ritual, or a song we always play on long drives. I hope our future is filled with small things that feel uniquely like us."
    },
    {
        prompt: "When you imagine celebrating another anniversary",
        message: "I hope every anniversary gives us a chance to look back with gratitude and look forward with excitement. I want to remember not only the big milestones but also the quiet everyday moments that made our relationship meaningful."
    },
    {
        prompt: "When you think about facing challenges together",
        message: "Life will not always follow our plans, and we may face difficult seasons. I hope we approach them as a team, listen before assuming, and remember that both of our feelings deserve care. I want us to keep learning how to work through things together."
    },
    {
        prompt: "When you imagine our future weekends",
        message: "I picture weekends with no urgent plans, favourite food, long walks, movies, and maybe a spontaneous outing. I hope we always make room for fun and rest, even when our schedules become busy."
    },
    {
        prompt: "When you think about supporting each other's dreams",
        message: "I want both of us to have room to grow, explore opportunities, and become the people we hope to be. Your dreams matter, and I hope we can celebrate each other's progress without ever feeling that one person's success takes away from the other."
    },
    {
        prompt: "When you imagine our future photographs",
        message: "I hope we take photographs in all kinds of places, wearing different outfits and making different expressions. Years from now, I want us to look through them and remember the stories behind every smile."
    },
    {
        prompt: "When you think about our future home-cooked meals",
        message: "I hope we have many meals together, from fancy dinners to simple food made on a tired evening. Even if a recipe goes wrong, I think sharing the kitchen and laughing about it could be one of life's sweetest pleasures."
    },
    {
        prompt: "When you wonder how we'll change",
        message: "We will both keep learning, changing, and discovering new parts of ourselves. I hope we stay curious about each other rather than assuming we already know everything. I want to keep meeting every version of you as life unfolds."
    },
    {
        prompt: "When you imagine our future celebrations with family",
        message: "I hope our future has many warm gatherings, shared meals, laughter, and people we care about around us. I want us to build a life that makes space for the relationships and traditions that matter to both of us."
    },
    {
        prompt: "When you think about our future adventures nearby",
        message: "Not every adventure needs a plane ticket. We can discover a new café, take a different road, visit a nearby place, or spend an afternoon exploring. I hope we never stop finding little adventures close to home."
    },
    {
        prompt: "When you think about the promises we should keep",
        message: "I hope we promise to communicate honestly, respect each other's boundaries, make time for one another, and keep showing appreciation. Big promises matter, but the small promises we keep every day matter just as much."
    },
    {
        prompt: "When you imagine a quiet future evening",
        message: "I imagine us sitting together after a long day, sharing stories, checking in with each other, and enjoying the comfort of familiar company. I hope we never underestimate how beautiful an ordinary evening can be."
    },
    {
        prompt: "When you wonder if we'll still make each other laugh",
        message: "I hope we keep our silly jokes, playful teasing, and ridiculous conversations for years. I want us to stay friends as well as partners, finding new reasons to laugh even when life becomes serious."
    },
    {
        prompt: "When you think about everything still waiting for us",
        message: "There are so many places we haven't seen, conversations we haven't had, and memories we haven't made yet. I hope we stay excited about what is ahead while appreciating the beautiful moments we already share."
    },
    {
        prompt: "When you want to imagine our future together",
        message: "I cannot predict every chapter, but I hope we keep writing our story with patience, honesty, affection, and shared effort. Whatever dreams we build, I want both of us to feel free to grow and happy to share the journey."
    }
];

const justBecauseLetters = [
    {
        prompt: "Just because I love you",
        message: "There is no special reason for this letter. I just wanted you to know that I love you. Not because of something you did or something you said, but simply because you are you. And that is more than enough for me."
    },
    {
        prompt: "Because you make ordinary days special",
        message: "You have this beautiful way of making ordinary moments feel worth remembering. A simple conversation, a random laugh, or even a quiet moment with you can become my favourite part of the day. I am grateful for all of it."
    },
    {
        prompt: "Because you crossed my mind",
        message: "I was doing absolutely nothing romantic, and somehow my thoughts found their way to you. So here I am, sending you a little reminder that someone is thinking about you and smiling because of it."
    },
    {
        prompt: "Because your smile is my favourite",
        message: "If I could keep one picture in my mind forever, it would be your happiest smile. I hope life gives you countless reasons to wear it. And whenever I can, I hope I get to be one of those reasons."
    },
    {
        prompt: "Because I am grateful for you",
        message: "Thank you for being part of my life. Thank you for your time, your conversations, your patience, and the little things you may not even realise I notice. Having you in my world is something I never want to take for granted."
    },
    {
        prompt: "Because I love the little things about you",
        message: "I love your little habits, your expressions, the way you tell stories, and the things that make you uniquely you. It is funny how the smallest details can become some of the biggest reasons someone feels special."
    },
    {
        prompt: "Because I would choose you again",
        message: "If I could go back and meet you all over again, I would still want to know your story, hear your thoughts, and discover all the little things that make you who you are. I would happily choose the beginning again."
    },
    {
        prompt: "Because you feel like home",
        message: "Home is not always a place. Sometimes it is a voice, a familiar laugh, or the comfort of being understood. You bring a kind of warmth into my life that makes even ordinary moments feel safe and meaningful."
    },
    {
        prompt: "Because I love talking to you",
        message: "I could talk to you about important things, completely random things, and absolutely nothing at all. Somehow, conversations with you never feel like a waste of time. I hope we never run out of things to tell each other."
    },
    {
        prompt: "Because you deserve a handwritten letter",
        message: "If this were written on paper, I would probably spend too long choosing the perfect words and still end up saying the same thing: you mean so much to me. I hope you keep this little letter as a reminder of that."
    },
    {
        prompt: "Because I love being your person",
        message: "I feel lucky when you share your thoughts, your plans, your worries, and your happiest moments with me. I hope I can continue being someone you feel comfortable turning to, while always respecting the space and individuality that make you who you are."
    },
    {
        prompt: "Because you make me laugh",
        message: "Some of my favourite memories are probably the moments when we laughed at something that nobody else would understand. I hope we keep collecting those ridiculous little memories. They are precious to me."
    },
    {
        prompt: "Because you deserve flowers",
        message: "Imagine a beautiful bunch of flowers arriving just for you, with a tiny note saying that you are appreciated more than words can explain. Until I can make that happen, let this letter be your little bouquet."
    },
    {
        prompt: "Because I love your voice",
        message: "There is something comforting about hearing your voice. Even a simple hello can make a day feel a little brighter. I hope we always make time for those conversations that somehow turn into hours."
    },
    {
        prompt: "Because you make life sweeter",
        message: "Life has its busy days, unexpected problems, and ordinary routines. But having you to share little moments with makes the journey sweeter. I am glad our paths crossed, and I am happy to keep discovering life with you."
    },
    {
        prompt: "Because I want you to feel appreciated",
        message: "I hope you know that you are not taken for granted. Your effort, your kindness, your presence, and the time you give mean something to me. I may not always say it perfectly, but I appreciate you more than you know."
    },
    {
        prompt: "Because I love our memories",
        message: "Sometimes I catch myself remembering little moments we have shared and smiling without even noticing. I hope we keep making memories that we can look back on years later and say, 'Remember when that happened?'"
    },
    {
        prompt: "Because you are my favourite hello",
        message: "There is something lovely about seeing you after a long day or hearing from you when I least expect it. Your presence brings a special kind of happiness. I hope I can give you that same feeling too."
    },
    {
        prompt: "Because I believe in us",
        message: "I don't expect us to be perfect. I hope we keep being honest, patient, and willing to understand one another. What matters to me is that we keep putting care into the relationship we are building."
    },
    {
        prompt: "Because I want to make you smile",
        message: "This letter has one simple mission: make you smile, even if only a little. So imagine me looking at you with the biggest grin and saying, 'Hey, you're wonderful, and I really, really like you.'"
    },
    {
        prompt: "Because you are wonderfully unique",
        message: "There is nobody else with your exact combination of thoughts, humour, dreams, and little quirks. I don't want a copy of someone else. I love getting to know the person you are, one day at a time."
    },
    {
        prompt: "Because I love sharing life with you",
        message: "I love the idea of sharing stories, trying new things, supporting each other's goals, and finding happiness in the small details. Thank you for letting me be part of your world."
    },
    {
        prompt: "Because you deserve a little happiness",
        message: "I hope something unexpectedly lovely happens to you today. Maybe your favourite song plays, your food tastes extra good, or someone makes you laugh. Whatever it is, I hope you pause and enjoy it."
    },
    {
        prompt: "Because I am happy you're here",
        message: "Out of all the things that could have happened in life, our paths crossed. I don't want to overlook how special that is. I am happy to know you, happy to share moments with you, and grateful that you are here."
    },
    {
        prompt: "Because there is no end to my little love notes",
        message: "One letter could never hold everything I want to say, so here is one more: I love you. On the exciting days, the quiet days, and the completely ordinary days. Just because. Always with care, and always with a grateful heart."
    }
];



type Names = {
    yourName: string;
    partnerName: string;
    personalNote: string;
};

export default function EnvelopesPage() {
    const [emotion, setEmotion] = useState("Your letters");

    const [names, setNames] = useState<Names>({
        yourName: "",
        partnerName: "",
        personalNote: "",
    });

    const [opened, setOpened] = useState<number | null>(null);
    const [favourites, setFavourites] = useState<number[]>([]);
    const [showFavourites, setShowFavourites] = useState(false);
    const [copied, setCopied] = useState(false);
    const [databaseLetters, setDatabaseLetters] = useState<
        {
            id: string;
            emotion: string;
            letter_number: number;
            prompt: string;
            message: string;
        }[]
    >([]);







    const activeLetters =
        emotion === "When You're Feeling Low"
            ? lowLetters
            : emotion === "When You Need Love"
                ? loveLetters
                : emotion === "When We're Upset"
                    ? angryLetters
                    : emotion === "When You're Happy"
                        ? happyLetters
                        : emotion === "When You Need a Reminder"
                            ? reminderLetters
                            : emotion === "When You Feel Insecure"
                                ? insecureLetters
                                : emotion === "When You Want Romance"
                                    ? romanceLetters
                                    : emotion === "When You Think About Our Future"
                                        ? futureLetters
                                        : emotion === "Just Because I Love You"
                                            ? justBecauseLetters
                                            : letters;









    useEffect(() => {
        const selected = sessionStorage.getItem("selectedEmotion");
        const details = sessionStorage.getItem("openWhenDetails");

        let currentEmotion = "Your letters";

        if (selected) {
            try {
                const selectedData = JSON.parse(selected);
                currentEmotion = selectedData.title || "Your letters";
                setEmotion(currentEmotion);
            } catch {
                console.error("Could not load selected emotion.");
            }
        }

        if (details) {
            try {
                setNames(JSON.parse(details));
            } catch {
                console.error("Could not load personalization details.");
            }
        }

        const key =
            "openWhenFavourites_" +
            currentEmotion.toLowerCase().replace(/[^a-z0-9]+/g, "_");

        const saved = localStorage.getItem(key);

        if (saved) {
            try {
                setFavourites(JSON.parse(saved));
            } catch {
                console.error("Could not load favourites.");
            }
        } else {
            setFavourites([]);
        }

    }, []);

    useEffect(() => {
        const fetchLetters = async () => {
            const { data, error } = await supabase
                .from("letters")
                .select("id, emotion, letter_number, prompt, message")
                .order("emotion", { ascending: true })
                .order("letter_number", { ascending: true });

            if (error) {
                console.error("Error fetching letters:", error.message);
                return;
            }

            setDatabaseLetters(data || []);
            console.log("Letters fetched:", data?.length);
        };

        fetchLetters();
    }, []);
      


    function toggleFavourite(index: number) {
        const updated = favourites.includes(index)
            ? favourites.filter((item) => item !== index)
            : [...favourites, index];

        setFavourites(updated);

        const key =
            "openWhenFavourites_" +
            emotion.toLowerCase().replace(/[^a-z0-9]+/g, "_");

        localStorage.setItem(key, JSON.stringify(updated));
    }


    async function copyLetter(index: number) {
        const letter = activeLetters[index];

        const textToCopy = `
Open when ${letter.prompt.toLowerCase()}.

My dearest ${names.partnerName || "love"},

${letter.message}

${names.personalNote
                ? `A little something from me: ${names.personalNote}\n`
                : ""}

With all my love,
${names.yourName || "Your favourite person"} ♡
    `.trim();

        try {
            await navigator.clipboard.writeText(textToCopy);
            setCopied(true);

            window.setTimeout(() => setCopied(false), 2000);
        } catch {
            alert("Unable to copy. Please try again.");
        }
    }

    return (
        <main className="envelope-gallery-page">
            <section className="envelope-gallery">

                <a href="/emotions" className="envelope-back">
                    ← Back to feelings
                </a>

                <div className="envelope-crown">♛</div>

                <p className="envelope-eyebrow">
                    A PRIVATE COLLECTION OF LOVE
                </p>

                <h1>{emotion}</h1>

                <p className="envelope-intro">
                    {names.partnerName
                        ? `Dear ${names.partnerName}, choose a letter for this moment.`
                        : "Choose an envelope and discover the words waiting for you."}
                </p>

                <div className="envelope-ornament">✦ ❧ ✦</div>

                <div className="envelope-count">
                    {favourites.length} FAVOURITE LETTERS SAVED
                </div>

                <div className="favourite-filter">
                    <button
                        className={!showFavourites ? "filter-active" : ""}
                        onClick={() => setShowFavourites(false)}
                    >
                        All Letters (25)
                    </button>

                    <button
                        className={showFavourites ? "filter-active" : ""}
                        onClick={() => setShowFavourites(true)}
                    >
                        ♥ Favourites ({favourites.length})
                    </button>
                </div>

                <div className="envelope-grid">
                    {activeLetters.map((letter, index) => {
                        if (showFavourites && !favourites.includes(index)) {
                            return null;
                        }

                        return (
                            <button
                                key={index}
                                className={`letter-envelope ${opened === index ? "selected-envelope" : ""
                                    }`}
                                onClick={() => {
                                    setOpened(index);
                                    setCopied(false);
                                }}
                            >
                                <span className="letter-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <span className="wax-seal">
                                    {favourites.includes(index) ? "♥" : "♡"}
                                </span>

                                <span className="letter-prompt">
                                    Open when {letter.prompt.toLowerCase()}.
                                </span>

                                <span className="letter-open-text">
                                    {favourites.includes(index)
                                        ? "SAVED ♥"
                                        : "OPEN THIS LETTER →"}
                                </span>
                            </button>
                        );
                    })}

                    {showFavourites && favourites.length === 0 && (
                        <p className="no-favourites">
                            No favourite letters yet. Open a letter and tap the heart to save it.
                        </p>
                    )}
                </div>

                {opened !== null && (
                    <div
                        className="letter-overlay"
                        onClick={() => setOpened(null)}
                    >
                        <div
                            className="royal-letter"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className="letter-close-icon"
                                onClick={() => setOpened(null)}
                                aria-label="Close letter"
                            >
                                ×
                            </button>

                            <div className="preview-crown">♛</div>

                            <p className="envelope-eyebrow">
                                A LETTER FROM THE HEART
                            </p>

                            <h2>
                                Open when {activeLetters[opened].prompt.toLowerCase()}.
                            </h2>

                            <div className="preview-divider">✦ ❧ ✦</div>

                            <p className="preview-message">
                                My dearest {names.partnerName || "love"},
                            </p>

                            <p className="preview-message">
                                {activeLetters[opened].message}
                            </p>

                            {names.personalNote && (
                                <p className="preview-message">
                                    A little something from me: {names.personalNote}
                                </p>
                            )}

                            <p className="preview-message">
                                With all my love,
                                <br />
                                {names.yourName || "Your favourite person"} ♡
                            </p>

                            <div className="letter-bottom-ornament">
                                ❦
                            </div>

                            <div className="letter-actions">
                                <button
                                    className="favourite-button"
                                    onClick={() => toggleFavourite(opened)}
                                >
                                    {favourites.includes(opened)
                                        ? "♥ Saved to favourites"
                                        : "♡ Add to favourites"}
                                </button>

                                <button
                                    className="copy-button"
                                    onClick={() => copyLetter(opened)}
                                >
                                    {copied ? "✓ Copied!" : "Copy this letter"}
                                </button>

                                <button
                                    className="close-letter"
                                    onClick={() => setOpened(null)}
                                >
                                    Close this letter
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                <p className="envelope-footer">
                    SEALED WITH LOVE · OPENED WITH FEELING
                </p>

            </section>
        </main>
    );
}
