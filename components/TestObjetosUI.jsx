{
  /* Se pueden estilizar las imagenes */
}
{
  /* <Image
        source={imgUri}
        style={{
          width: 200, 
          height: 200, 
          resizeMode: 'center',}}
      /> */
}
{
  /* Este boton se comportara de manera nativa no tiene tantos estilos */
}
{
  /* <Button title="Click aqui" onPress={() => alert('Hola!')} /> */
}

{
  /* Este boton se puede estilizar pero no se comporta de manera nativa */
}
{
  /* <TouchableHighlight
        onPress={() => alert('Hola!')}
        style={{ width: 200, height: 100, backgroundColor: 'red' }}
      >
        <Text>Click aqui</Text>
      </TouchableHighlight> */
}

{
  /* <Pressable
        onPress={() => {
          // setTimesPressed(current => current + 1);
        }}
        style={({ pressed }) => [
          {
            backgroundColor: pressed ? 'rgb(210, 230, 255)' : 'white',
          },
          styles.wrapperCustom,
        ]}
      >
        {({ pressed }) => (
          <Text
            style={{
              fontSize: pressed ? 30 : 20,
            }}
          >
            {pressed ? 'Pressed!' : 'Press Me'}
          </Text>
        )}
      </Pressable> */

}