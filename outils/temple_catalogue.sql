insert into site_catalogue (slug,univers,domaine,titre,offre,lien,actif) values
('diag-temple-rec','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Recommenceur »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=rec',true),
('diag-temple-anc','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « L''Ancien sportif »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=anc',true),
('diag-temple-fan','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Fantôme de la salle »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=fan',true),
('diag-temple-col','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Collectionneur de programmes »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=col',true),
('diag-temple-sta','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Stagnant »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=sta',true),
('diag-temple-cos','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Costaud enrobé »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=cos',true),
('diag-temple-mai','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Maigre qui ne prend pas »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=mai',true),
('diag-temple-ass','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « L''Homme assis »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=ass',true),
('diag-temple-per','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Père qui passe en dernier »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=per',true),
('diag-temple-dos','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « L''Homme au dos »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=dos',true),
('diag-temple-ctr','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Contrôleur »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=ctr',true),
('diag-temple-cmp','coaching','Bilan TEMPLE','Ton Bilan TEMPLE · profil « Le Compensateur »','CYCLE','https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching/diagnostic/corps/?p=cmp',true)
on conflict (slug) do update set titre=excluded.titre, lien=excluded.lien, actif=true;
