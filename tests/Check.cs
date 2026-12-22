namespace GameDevMaster {
 public static class Verify {
  public class Token {public int Value;}
  static void Check(bool b,string k){if(!b)throw new Exception(k);}
  public static void Run(){
   var p=new Point();p.Move(3,4,5,1);Check(p.X==3&&p.Y==4,"move");
   p.Chase(new Point(),10,1);Check(p.X==0&&p.Y==0,"chase");
   p.Follow(new Point(5,0),1,1);Check(p.X>3&&p.X<4,"camera");
   var b=new Bag(1);Check(b.Change(1)&&!b.Change(int.MaxValue)&&b.Change(-1),"bag");
   var h=new Health(2);Check(h.Hit(4)&&!h.Hit(1),"hit");
   var f=new Flow();Check(f.Go(Phase.Pause)&&!f.Go(Phase.End),"flow");
   var c=new Channel<int>();int n=0;Action<int> a=x=>n+=x;c.Received+=a;c.Send(1);c.Received-=a;c.Send(1);Check(n==1,"channel");
   var pool=new Pool<Token>();var t=pool.Take(x=>x.Value=8);Check(pool.Release(t)&&!pool.Release(t)&&pool.Take(x=>x.Value=0)==t&&t.Value==0,"pool");
   var q=Profile.Decode(new Profile(9,125).Encode());Check(q.Best==9&&q.Volume==100&&Profile.Decode("bad").Best==0,"profile");
   float gain=0;q.Play(x=>gain=x);Check(gain==1,"audio");
  }
 }
}
