// Kategori -> haber kaynağı (RSS). Buradan ekleyip çıkarabilirsiniz.
// Kategori adları sitedeki kategori adlarıyla aynı olmalı.
const s=q=>'https://news.google.com/rss/search?q='+encodeURIComponent(q)+'&hl=tr&gl=TR&ceid=TR:tr';
const t=n=>'https://news.google.com/rss/headlines/section/topic/'+n+'?hl=tr&gl=TR&ceid=TR:tr';
module.exports={
 'Türk Dünyası':s('Türk Devletleri Teşkilatı OR Kazakistan OR Özbekistan OR Kırgızistan OR Türkmenistan when:2d'),
 'Türkiye':t('NATION'),
 'Azerbaycan':s('Azerbaycan when:1d'),
 'Dünya':t('WORLD'),
 'Ekonomi':t('BUSINESS'),
 'Teknoloji':t('TECHNOLOGY'),
 'Spor':t('SPORTS'),
 'Kültür':t('ENTERTAINMENT')
};
