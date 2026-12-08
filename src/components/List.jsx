import Person from './Person'

const List = ({ people }) => {
    return (
        <section>
            {people.map(person => (
                // destructures name and age from props
                // key goes on person, not inside it
                <Person key={person.id} {...person} />
            ))}
        </section>
    )
}

export default List