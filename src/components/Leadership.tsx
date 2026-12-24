export const Leadership = () => (
  <section id="Leadership" className="wrap blockspace split">
    <div>
      <div className="label">03 / Beyond the classroom</div>
      <h2>Leadership</h2>
    </div>
    <div>
      <h3>Sagor Dighi College Science Club</h3>
      <b>Executive member</b>
      <p>
        I led the robotics competition at our annual science carnival. I
        coordinated more than 60 volunteers, explained their assignments and
        stepped in when problems came up.
      </p>
      <p>
        On the third day, our robotics team had no scheduled events. I joined
        the project display team to help coordinate judging with professors from
        the University of Dhaka.
      </p>
      <div className="flex gap-2 flex-wrap mt-6">
        {[
          "Event planning",
          "Volunteer supervision",
          "Team communication",
          "Competition logistics",
        ].map((s) => (
          <span className="tag" key={s}>
            {s}
          </span>
        ))}
      </div>
    </div>
  </section>
);
